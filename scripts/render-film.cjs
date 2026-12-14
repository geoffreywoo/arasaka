const { createCanvas, loadImage } = require("@napi-rs/canvas");
const { spawn } = require("node:child_process"),
  fs = require("node:fs"),
  { once } = require("node:events");
const path = require("node:path"),
  asset = (f) => path.resolve("assets", f);
const clamp = (t) => Math.max(0, Math.min(1, t)),
  ease = (t) => (1 - Math.cos(Math.PI * clamp(t))) / 2;
const dir = asset("films");
fs.mkdirSync(dir, { recursive: true });
async function render(phone) {
  const src = async (f) => loadImage(await require("sharp")(f).png().toBuffer());
  const plat = await src(asset("source/westbound-v7.png")),
    device = await src(asset("source/relic-hero-v6.png")),
    vault = await src(asset("source/mikoshi-vault-v6.png")),
    suite = await src(asset("source/appointment-v7.png")),
    symbol = await src(asset("arasaka-mark-white.png")),
    word = await src(asset("arasaka-wordmark-clean-white.png"));
  const train = await src(asset("source/maglev-v7.png"));
  const w = phone ? 720 : 1280,
    h = phone ? 900 : 720,
    can = createCanvas(w, h),
    ctx = can.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  const name = phone ? "westbound-portrait-v7" : "westbound-wide-v7";
  const enc = spawn(
    process.env.FFMPEG || "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-f",
      "rawvideo",
      "-pix_fmt",
      "rgba",
      "-s",
      w + "x" + h,
      "-r",
      "24",
      "-i",
      "-",
      "-an",
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "21",
      "-preset",
      "medium",
      "-movflags",
      "+faststart",
      dir + "/" + name + ".mp4",
    ],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const done = once(enc, "exit");
  function scene(img, z, x, y, paint) {
    ctx.save();
    const s = Math.max(w / img.width, h / img.height) * z;
    ctx.translate((w - img.width * s) * x, (h - img.height * s) * y);
    ctx.scale(s, s);
    ctx.drawImage(img, 0, 0);
    if (paint) paint();
    ctx.restore();
  }
  function light(x, y, width, height, alpha, rotation, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(width, height);
    ctx.globalCompositeOperation = "screen";
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "rgba(" + color + "," + alpha + ")");
    g.addColorStop(1, "rgba(" + color + ",0)");
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function black(a) {
    ctx.fillStyle = "rgba(6,7,8," + clamp(a) + ")";
    ctx.fillRect(0, 0, w, h);
  }

  for (let i = 0; i < 360; i++) {
    const t = i / 24;
    ctx.fillStyle = "#060708";
    ctx.fillRect(0, 0, w, h);
    if (t < 4.25) {
      const u = t / 4.25;
      scene(plat, 1.025 + u * 0.086, phone ? 0.245 + 0.025 * u : 0.35 + 0.23 * u, 0.75, () => {
        // The express passes behind the two passengers, following the elevated track.
        const x = 1820 - u * 1550;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(1672, 0);
        ctx.lineTo(1672, 620);
        ctx.lineTo(699, 608);
        ctx.bezierCurveTo(712, 539, 645, 538, 653, 604);
        ctx.lineTo(590, 606);
        ctx.bezierCurveTo(623, 550, 542, 545, 543, 596);
        ctx.lineTo(0, 590);
        ctx.closePath();
        ctx.clip();
        ctx.translate(x, 586 + x * 0.008);
        ctx.rotate(0.008);
        ctx.globalAlpha = 0.93;
        ctx.drawImage(train, 0, 296, 2172, 166, 0, -42, 601, 46);
        light(20, -10, 42, 12, 0.48, 0, "255,243,217");
        ctx.restore();
        light(531 + u * 72, 245, 290, 340, 0.18 * Math.sin(u * 3.14), 0, "252,211,149");
        light(1336, 290 + u * 40, 12, 302, 0.19 + 0.16 * Math.sin(u * 3.14), 0, "246,57,43");
      });
    } else if (t < 6.75) {
      const u = (t - 4.25) / 2.5;
      scene(device, 1.54 - 0.24 * u, phone ? 0.87 - 0.025 * u : 0.985 - 0.01 * u, 0.34 + u * 0.14, () => {
        light(794 + 540 * u, 272, 49, 262, 0.3, -0.57, "255,234,204");
        light(1015, 311, 100, 58, 0.52 * ease(u * 1.6), -0.75, "240,14,10");
      });
    } else if (t < 9.25) {
      const u = (t - 6.75) / 2.5;
      scene(vault, 1.08 - 0.075 * u, 0.5, 0.83, () => {
        light(687, 550 - u * 330, 166, 450, 0.13 - 0.12 * u, 0, "161,184,195");
        for (let x of [495, 869]) light(x, 595 - u * 570, 5, 116, 0.72, 0.01, "250,32,23");
      });
    } else if (t < 13.5) {
      const u = (t - 9.25) / 4.25;
      scene(suite, 1.115 - 0.105 * u, phone ? 0.54 + 0.01 * u : 0.35 + 0.1 * u, 0.63, () => {
        // Rain on the far pane, clipped to the interior window frames.
        ctx.save();
        ctx.beginPath();
        ctx.rect(235, 130, 300, 420);
        ctx.rect(575, 130, 368, 413);
        ctx.clip();
        ctx.strokeStyle = "rgba(222,244,255,.3)";
        for (let j = 0; j < 190; j++) {
          const x = 235 + ((j * 127.43) % 719),
            y = 120 + ((j * 56.45 + u * (142 + (j % 14) * 34)) % 450);
          ctx.lineWidth = j % 4 === 1 ? 1.4 : 0.8;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 0.6, y + 4 + (j % 15));
          ctx.stroke();
        }
        ctx.restore();
        const on = 0.17 + 0.54 * ease((u - 0.35) * 4);
        light(625, 704, 23, 12, on, 0, "253,30,13");
        light(625, 735, 11, 37, on * 0.54, 0, "255,43,22");
      });
      black(ease((t - 12.32) / 1.18));
    }
    if (t >= 13.08) {
      ctx.save();
      ctx.globalAlpha = ease((t - 13.08) / 0.48) * (1 - ease((t - 14.76) / 0.24));
      let sw = phone ? 55 : 59,
        ww = phone ? 251 : 270,
        gap = phone ? 15 : 18,
        x = (w - sw - gap - ww) / 2,
        wh = (ww * word.height) / word.width;
      ctx.drawImage(symbol, x, (h - sw) / 2, sw, sw);
      ctx.drawImage(word, x + sw + gap, (h - wh) / 2, ww, wh);
      ctx.restore();
    }

    if (!enc.stdin.write(Buffer.from(can.data()))) await once(enc.stdin, "drain");
  }
  enc.stdin.end();
  const [status] = await done;
  if (status) throw Error("encoding error");
  console.log(name, fs.statSync(dir + "/" + name + ".mp4").size);
}
(async () => {
  await render(false);
  await render(true);
})();
