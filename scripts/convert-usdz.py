"""Repack the included scan. USDC offsets and plinth crop are specific to this asset."""

from pathlib import Path
import hashlib
import struct
from zipfile import ZipFile
import numpy as np
import lz4.block

path = Path("references/3D_Alma_Mater.usdz")
if (
    hashlib.sha256(path.read_bytes()).hexdigest()
    != "32902d261bd5250fe0bfc7ee8077f479cf42f90b0f1c24a217fbed140302cf8f"
):
    raise ValueError(
        "Expected the original Alma Mater scan. The offsets only apply to that USDZ."
    )
archive = ZipFile(path)
a = archive.read("scene.usdc")


# Decode each packed USDC index stream, then reconstruct indices by summing deltas.
def data(off, w=3):
    n = struct.unpack_from("<Q", a, off)[0]
    return np.frombuffer(a, offset=off + 8, count=w * n, dtype="<f4").reshape(-1, w)


def faces(off):
    n, size = struct.unpack_from("<QQ", a, off)
    b = lz4.block.decompress(
        a[off + 17 : off + 16 + size], uncompressed_size=5 * n + 10
    )
    common = struct.unpack_from("<i", b)[0]
    pos = 4 + (n + 3) // 4
    out = np.empty(n, np.int64)
    for j in range(n):
        f = (b[4 + (j >> 2)] >> (2 * (j & 3))) & 3
        if f:
            out[j] = struct.unpack_from(["", "b", "<h", "<i"][f], b, pos)[0]
            pos += 1 << (f - 1)
        else:
            out[j] = common
    return out.cumsum().reshape(-1, 3)


pieces = []
for i, (n, p, u, f) in enumerate(
    zip(
        [494488, 1019536, 1581696, 1644872],
        [1717080, 2242128, 2804288, 2867464],
        [2939592, 3289624, 3664400, 3706520],
        [1023, 246099, 475459, 484856],
    )
):
    v = data(p)
    ns = data(n)
    uv = data(u, 2)
    tri = faces(f)
    pieces.append((v, ns, uv, tri))

# Align the plinth faces with campus axes before cropping.
V = np.concatenate([p[0] for p in pieces])
N = np.concatenate([p[1] for p in pieces])
F = np.concatenate(
    [p[3] + sum(len(j[0]) for j in pieces[:i]) for i, p in enumerate(pieces)]
)


def normals(V):
    a, b, c = V[F].transpose(1, 0, 2)
    n = np.cross(b - a, c - a)
    w = np.linalg.norm(n, axis=1)
    return n / np.maximum(1e-10, w[:, None]), w


n, w = normals(V)
mu = V[F].mean(1)


def fit(direction):
    d = direction / np.linalg.norm(direction)
    for angle in [0.25, 0.14, 0.075, 0.04, 0.025]:
        cos = n @ d
        i = (np.abs(cos) > np.cos(angle)) & (mu[:, 2] < -1)
        d = (cos[i] * w[i]) @ n[i]
        d /= np.linalg.norm(d)
    return d


x, y, z = map(fit, [[1, 0.25, 0], [-0.25, 1, 0], [0, 0, 1]])
print(x, y, z)
B = np.array([x, z, -y])
U, S, W = np.linalg.svd(B)
R = U @ W
P = V @ R.T
M = N @ R.T
out = Path("src/assets/models")
for i in range(3):
    path = Path("src/assets/textures/alma-mater") / f"{i}.jpg"
    path.write_bytes(archive.read(f"0/material{i:04d}_baseColor.jpg"))
start = 0
for i, (_, _, uv, tri) in enumerate(pieces):
    p = P[start : start + len(uv)].copy()
    m = M[start : start + len(uv)]
    start += len(uv)
    p = (p + [0.421, 1.77, 0.54]) * 1.228
    a = p[tri]
    mid = a.mean(1)
    # Remove the surrounding stairs and scanning area, retain the plinth.
    keep = (mid[:, 1] > 0.064) & (
        (mid[:, 1] > 1.13) | ((abs(mid[:, 0]) < 1.316) & (abs(mid[:, 2]) < 1.38))
    )
    t = tri[keep]
    used, t = np.unique(t.flatten(), return_inverse=True)
    q = np.column_stack((p[used] * 6200, m[used] * 32766, (uv[used] - 0.5) * 64000))
    assert np.max(abs(q)) < 32767
    expected = [(30075, 158796), (36667, 171795), (4761, 9018), (4921, 10947)]
    assert (len(q), t.size) == expected[i], "Mesh dimensions changed"
    (out / f"part-{i}.bin").write_bytes(
        np.round(q).astype("<i2").tobytes() + t.astype("<u2").tobytes()
    )
    print(f"Section {i}: {len(q)} vertices, {t.size//3} triangles")
archive.close()
