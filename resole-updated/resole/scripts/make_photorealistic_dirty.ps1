$csharp = @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public class SneakerWeathering {
    // Multi-octave 2D value noise for realistic organic texturing
    private static float Hash(int x, int y, int seed) {
        int n = x + y * 57 + seed * 131;
        n = (n << 13) ^ n;
        return (1.0f - ((n * (n * n * 15731 + 789221) + 1376312589) & 0x7fffffff) / 1073741824.0f) * 0.5f + 0.5f;
    }

    private static float SmoothNoise(float x, float y, int seed) {
        int ix = (int)Math.Floor(x);
        int iy = (int)Math.Floor(y);
        float fx = x - ix;
        float fy = y - iy;

        // Smoothstep interpolation
        float sx = fx * fx * (3.0f - 2.0f * fx);
        float sy = fy * fy * (3.0f - 2.0f * fy);

        float n00 = Hash(ix, iy, seed);
        float n10 = Hash(ix + 1, iy, seed);
        float n01 = Hash(ix, iy + 1, seed);
        float n11 = Hash(ix + 1, iy + 1, seed);

        float nx0 = n00 * (1.0f - sx) + n10 * sx;
        float nx1 = n01 * (1.0f - sx) + n11 * sx;

        return nx0 * (1.0f - sy) + nx1 * sy;
    }

    private static float FractalNoise(float x, float y, int octaves, int seed) {
        float total = 0f;
        float amp = 1f;
        float maxAmp = 0f;
        float freq = 1f;

        for (int i = 0; i < octaves; i++) {
            total += SmoothNoise(x * freq, y * freq, seed + i * 37) * amp;
            maxAmp += amp;
            amp *= 0.5f;
            freq *= 2.0f;
        }

        return total / maxAmp;
    }

    public static void Process(string srcPath, string destPath) {
        using (Bitmap srcBmp = (Bitmap)Image.FromFile(srcPath)) {
            int w = srcBmp.Width;
            int h = srcBmp.Height;

            Bitmap destBmp = new Bitmap(w, h, PixelFormat.Format24bppRgb);

            // Lock bits for fast unsafe memory processing
            BitmapData srcData = srcBmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
            BitmapData destData = destBmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.WriteOnly, PixelFormat.Format24bppRgb);

            int stride = srcData.Stride;
            byte[] srcBytes = new byte[stride * h];
            byte[] destBytes = new byte[stride * h];

            Marshal.Copy(srcData.Scan0, srcBytes, 0, srcBytes.Length);
            Array.Copy(srcBytes, destBytes, srcBytes.Length);

            srcBmp.UnlockBits(srcData);

            // 1. Precalculate edge intensity map (Sobel-like) to detect stitching lines and panel seams
            float[,] edgeMap = new float[w, h];
            for (int y = 1; y < h - 1; y++) {
                int rowAbove = (y - 1) * stride;
                int rowCenter = y * stride;
                int rowBelow = (y + 1) * stride;

                for (int x = 1; x < w - 1; x++) {
                    int cLeft = (x - 1) * 3;
                    int cRight = (x + 1) * 3;
                    int cCenter = x * 3;

                    int lumL = (srcBytes[rowCenter + cLeft] + srcBytes[rowCenter + cLeft + 1] + srcBytes[rowCenter + cLeft + 2]) / 3;
                    int lumR = (srcBytes[rowCenter + cRight] + srcBytes[rowCenter + cRight + 1] + srcBytes[rowCenter + cRight + 2]) / 3;
                    int lumU = (srcBytes[rowAbove + cCenter] + srcBytes[rowAbove + cCenter + 1] + srcBytes[rowAbove + cCenter + 2]) / 3;
                    int lumD = (srcBytes[rowBelow + cCenter] + srcBytes[rowBelow + cCenter + 1] + srcBytes[rowBelow + cCenter + 2]) / 3;

                    float dx = (lumR - lumL);
                    float dy = (lumD - lumU);
                    float mag = (float)Math.Sqrt(dx * dx + dy * dy);
                    edgeMap[x, y] = Math.Min(1.0f, mag / 70.0f);
                }
            }

            Random rnd = new Random(1337);

            // Define realistic splatter droplet centers (with irregular aspect and organic falloff)
            int numSplats = 85;
            float[] splatX = new float[numSplats];
            float[] splatY = new float[numSplats];
            float[] splatR = new float[numSplats];
            float[] splatDens = new float[numSplats];

            for (int i = 0; i < numSplats; i++) {
                // Heavier splatter concentration near the bottom / midsole and toe
                float t = (float)rnd.NextDouble();
                if (t < 0.65f) {
                    // Midsole and lower sidewall
                    splatX[i] = 160 + (float)rnd.NextDouble() * 980;
                    splatY[i] = 480 + (float)rnd.NextDouble() * 190;
                    splatR[i] = 4f + (float)rnd.NextDouble() * 18f;
                    splatDens[i] = 0.45f + (float)rnd.NextDouble() * 0.45f;
                } else if (t < 0.88f) {
                    // Toe box kick-up
                    splatX[i] = 780 + (float)rnd.NextDouble() * 380;
                    splatY[i] = 400 + (float)rnd.NextDouble() * 180;
                    splatR[i] = 3f + (float)rnd.NextDouble() * 14f;
                    splatDens[i] = 0.35f + (float)rnd.NextDouble() * 0.40f;
                } else {
                    // Eyestay / lace side splashes
                    splatX[i] = 450 + (float)rnd.NextDouble() * 350;
                    splatY[i] = 300 + (float)rnd.NextDouble() * 180;
                    splatR[i] = 2.5f + (float)rnd.NextDouble() * 8f;
                    splatDens[i] = 0.30f + (float)rnd.NextDouble() * 0.35f;
                }
            }

            // Define realistic curb scuffs (horizontal abrasion streaks on midsole)
            int numScuffs = 28;
            float[] scuffX = new float[numScuffs];
            float[] scuffY = new float[numScuffs];
            float[] scuffLen = new float[numScuffs];
            float[] scuffThick = new float[numScuffs];
            float[] scuffAngle = new float[numScuffs];
            float[] scuffIntensity = new float[numScuffs];

            for (int i = 0; i < numScuffs; i++) {
                // Focus scuffs on heel outer rubber and toe front outer rubber
                bool heel = rnd.NextDouble() < 0.55;
                if (heel) {
                    scuffX[i] = 180 + (float)rnd.NextDouble() * 260;
                    scuffY[i] = 550 + (float)rnd.NextDouble() * 85;
                } else {
                    scuffX[i] = 880 + (float)rnd.NextDouble() * 240;
                    scuffY[i] = 560 + (float)rnd.NextDouble() * 80;
                }
                scuffLen[i] = 25f + (float)rnd.NextDouble() * 65f;
                scuffThick[i] = 2.0f + (float)rnd.NextDouble() * 5.0f;
                scuffAngle[i] = (float)((rnd.NextDouble() - 0.5) * 0.25); // slight angle
                scuffIntensity[i] = 0.45f + (float)rnd.NextDouble() * 0.40f;
            }

            // Toe box natural flex creases
            // We define 3 subtle crease trajectories across X=[820..1020], Y=[440..510]
            float[] creaseBaseY = new float[] { 455f, 480f, 505f };
            float[] creaseBaseX1 = new float[] { 830f, 820f, 835f };
            float[] creaseBaseX2 = new float[] { 990f, 1020f, 1010f };

            // Process every pixel
            for (int y = 0; y < h; y++) {
                int rowOffset = y * stride;

                for (int x = 0; x < w; x++) {
                    int p = rowOffset + x * 3;
                    byte origB = srcBytes[p];
                    byte origG = srcBytes[p + 1];
                    byte origR = srcBytes[p + 2];

                    float lum = (origR + origG + origB) / 3.0f;

                    // Shoe mask: identify sneaker vs dark studio background
                    // Background is uniform charcoal/black (lum < 38, corners ~17)
                    if (lum < 36f && origR < 40 && origG < 40 && origB < 40) {
                        // Background: leave 100% untouched!
                        continue;
                    }

                    // Feathered shoe mask for soft transition at sneaker silhouettes
                    float shoeMask = 1.0f;
                    if (lum < 52f) {
                        shoeMask = Math.Max(0.0f, (lum - 36f) / 16f);
                    }

                    // Normalized coordinates for region weighting
                    float ny = (float)y / h;
                    float nx = (float)x / w;

                    // Multi-frequency noise for organic street dust & patina
                    float coarseNoise = FractalNoise(x * 0.008f, y * 0.008f, 3, 101);
                    float fineNoise = FractalNoise(x * 0.045f, y * 0.045f, 2, 202);
                    float microDust = (float)rnd.NextDouble() * 0.08f;

                    // --- 1. Atmospheric street grime & tonal reduction on white leather ---
                    // Pristine white becomes authentic worn sneaker off-white/patina
                    float upperDim = 0.0f;
                    if (y >= 210 && y <= 640 && x >= 120 && x <= 1200) {
                        // Stronger on lower half, lighter on top collar
                        float vertGrad = (float)Math.Pow(Math.Max(0.0, (y - 210.0) / 430.0), 1.2);
                        upperDim = (0.12f + vertGrad * 0.16f) * (0.8f + coarseNoise * 0.4f);
                    }

                    // --- 2. Midsole oxidation and heavy ground dirt ---
                    // Midsole is roughly Y in [525..650], especially lower foxing [570..650]
                    float midsoleGrime = 0.0f;
                    if (y >= 520 && y <= 660 && x >= 140 && x <= 1180) {
                        float distFromBottom = Math.Max(0.0f, 1.0f - Math.Abs(y - 620f) / 95f);
                        midsoleGrime = distFromBottom * (0.28f + coarseNoise * 0.28f + fineNoise * 0.12f);
                    }

                    // --- 3. Laces & Eyestay darkening / dust ---
                    float laceGrime = 0.0f;
                    if (x >= 520 && x <= 820 && y >= 230 && y <= 450 && lum > 170f) {
                        laceGrime = 0.22f * (0.7f + fineNoise * 0.6f);
                    }

                    // --- 4. Seam & stitching dirt accumulation ---
                    // Using our edgeMap: dirt naturally packs into physical seams
                    float seamDirt = 0.0f;
                    if (edgeMap[x, y] > 0.25f && y >= 230 && y <= 640) {
                        seamDirt = edgeMap[x, y] * 0.35f * (0.7f + fineNoise * 0.5f);
                    }

                    // --- 5. Natural toe box flex creases ---
                    float creaseDirt = 0.0f;
                    for (int c = 0; c < 3; c++) {
                        if (x >= creaseBaseX1[c] && x <= creaseBaseX2[c]) {
                            // Crease has a gentle natural curve
                            float prog = (x - creaseBaseX1[c]) / (creaseBaseX2[c] - creaseBaseX1[c]);
                            float curve = (float)Math.Sin(prog * Math.PI) * 7f;
                            float cy = creaseBaseY[c] + curve + (SmoothNoise(x * 0.06f, 0f, 400 + c) - 0.5f) * 6f;

                            float d = Math.Abs(y - cy);
                            if (d < 3.2f) {
                                float creaseFactor = (1.0f - d / 3.2f) * (float)Math.Sin(prog * Math.PI);
                                creaseDirt = Math.Max(creaseDirt, creaseFactor * 0.42f);
                            }
                        }
                    }

                    // --- 6. Organic mud/water droplets (splatters) ---
                    float splatGrime = 0.0f;
                    for (int i = 0; i < numSplats; i++) {
                        float dx = x - splatX[i];
                        float dy = y - splatY[i];
                        float dist = (float)Math.Sqrt(dx * dx + dy * dy);
                        float r = splatR[i];

                        if (dist < r * 1.5f) {
                            // Deform radius with noise for organic, non-circular splatter edge
                            float angle = (float)Math.Atan2(dy, dx);
                            float radiusPerturb = 1.0f + (SmoothNoise(angle * 3.0f, dist * 0.2f, 500 + i) - 0.5f) * 0.55f;
                            float effR = r * radiusPerturb;

                            if (dist < effR) {
                                float falloff = 1.0f - dist / effR;
                                // Subtle coffee-ring effect: rim is slightly denser
                                float rim = 0.85f + (float)Math.Pow(dist / effR, 2.5) * 0.45f;
                                float contribution = falloff * rim * splatDens[i];
                                splatGrime = Math.Max(splatGrime, contribution);
                            }
                        }
                    }

                    // --- 7. Curb scuffs (abrasions along outer rubber midsole) ---
                    float scuffFactor = 0.0f;
                    for (int i = 0; i < numScuffs; i++) {
                        float dx = x - scuffX[i];
                        float dy = y - scuffY[i];

                        // Rotate to scuff angle
                        float cosA = (float)Math.Cos(scuffAngle[i]);
                        float sinA = (float)Math.Sin(scuffAngle[i]);
                        float rotX = dx * cosA + dy * sinA;
                        float rotY = -dx * sinA + dy * cosA;

                        if (rotX >= 0 && rotX <= scuffLen[i]) {
                            // Scuff has friction texture modulation
                            float noiseMod = FractalNoise(x * 0.15f, y * 0.15f, 2, 700 + i);
                            float curThick = scuffThick[i] * (0.6f + noiseMod * 0.8f);

                            if (Math.Abs(rotY) < curThick) {
                                float scuffFalloff = 1.0f - Math.Abs(rotY) / curThick;
                                float lengthFalloff = (float)Math.Sin((rotX / scuffLen[i]) * Math.PI);
                                float s = scuffFalloff * lengthFalloff * scuffIntensity[i] * (0.65f + noiseMod * 0.5f);
                                scuffFactor = Math.Max(scuffFactor, s);
                            }
                        }
                    }

                    // Combine all realistic weathering factors
                    float totalDim = upperDim + midsoleGrime * 0.9f + laceGrime + seamDirt + creaseDirt + microDust;
                    totalDim = Math.Min(0.68f, totalDim); // don't totally black out the shoe

                    // Multiplicative darken for photographic authenticity
                    float mult = 1.0f - totalDim * shoeMask;
                    float newR = origR * mult;
                    float newG = origG * mult;
                    float newB = origB * mult;

                    // Warm dirt/oxidation color tinting (brown/sepia tone shift)
                    float dirtTintWeight = (midsoleGrime * 0.7f + upperDim * 0.4f + seamDirt * 0.5f) * shoeMask;
                    // Street dirt / soil color RGB: [120, 95, 70]
                    newR = newR * (1.0f - dirtTintWeight * 0.25f) + 115f * dirtTintWeight * 0.25f;
                    newG = newG * (1.0f - dirtTintWeight * 0.35f) + 90f * dirtTintWeight * 0.35f;
                    newB = newB * (1.0f - dirtTintWeight * 0.55f) + 65f * dirtTintWeight * 0.55f;

                    // Blend organic splatters (dark mud droplets)
                    if (splatGrime > 0.0f) {
                        float sWeight = Math.Min(0.85f, splatGrime * shoeMask);
                        // Dark dried mud color: [70, 52, 38]
                        newR = newR * (1.0f - sWeight) + 70f * sWeight;
                        newG = newG * (1.0f - sWeight) + 52f * sWeight;
                        newB = newB * (1.0f - sWeight) + 38f * sWeight;
                    }

                    // Blend curb scuffs (dark rubber friction transfer: [55, 52, 50])
                    if (scuffFactor > 0.0f) {
                        float scWeight = Math.Min(0.90f, scuffFactor * shoeMask);
                        newR = newR * (1.0f - scWeight) + 52f * scWeight;
                        newG = newG * (1.0f - scWeight) + 50f * scWeight;
                        newB = newB * (1.0f - scWeight) + 48f * scWeight;
                    }

                    // Clamp to valid byte range
                    destBytes[p] = (byte)Math.Max(0, Math.Min(255, (int)newB));
                    destBytes[p + 1] = (byte)Math.Max(0, Math.Min(255, (int)newG));
                    destBytes[p + 2] = (byte)Math.Max(0, Math.Min(255, (int)newR));
                }
            }

            // Copy back processed bytes to destination bitmap
            Marshal.Copy(destBytes, 0, destData.Scan0, destBytes.Length);
            destBmp.UnlockBits(destData);

            // Save high-quality JPEG
            ImageCodecInfo jpgEncoder = GetEncoder(ImageFormat.Jpeg);
            EncoderParameters encParams = new EncoderParameters(1);
            encParams.Param[0] = new EncoderParameter(Encoder.Quality, 95L);

            destBmp.Save(destPath, jpgEncoder, encParams);
            destBmp.Dispose();
        }
    }

    private static ImageCodecInfo GetEncoder(ImageFormat format) {
        ImageCodecInfo[] codecs = ImageCodecInfo.GetImageDecoders();
        foreach (ImageCodecInfo codec in codecs) {
            if (codec.FormatID == format.Guid) {
                return codec;
            }
        }
        return null;
    }
}
'@

Add-Type -TypeDefinition $csharp -ReferencedAssemblies System.Drawing

$src = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\care\clean-after.jpg"
$dest = "c:\Users\aditd\OneDrive\Desktop\resole-updated\resole\public\images\care\dirty-before.jpg"

[SneakerWeathering]::Process($src, $dest)
Write-Host "Photorealistic dirty-before.jpg generated successfully!"
