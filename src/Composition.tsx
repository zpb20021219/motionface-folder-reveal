import {
  AbsoluteFill,
  Img,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";

// Center coordinates in the unscaled desktop. Each key is [frame, x, y, width].
type Key = [number, number, number, number];
const files: { title: string; ext: string; keys: Key[] }[] = [
  {
    title: "学习笔记",
    ext: "md",
    keys: [
      [77, 720, 540, 120],
      [85, 778, 500, 126],
      [90, 819, 475, 130],
      [95, 875, 453, 136],
      [100, 942, 435, 140],
      [105, 1013, 430, 146],
      [110, 1082, 441, 152],
      [115, 1146, 464, 156],
      [120, 1200, 491, 160],
      [125, 1240, 515, 164],
      [130, 1265, 530, 166],
      [135, 1277, 538, 167],
      [140, 1280, 540, 168],
    ],
  },
  {
    title: "结构参数索引",
    ext: "json",
    keys: [
      [138, 720, 540, 120],
      [145, 787, 459, 124],
      [150, 866, 405, 128],
      [155, 956, 362, 132],
      [160, 1069, 307, 138],
      [165, 1192, 281, 144],
      [170, 1317, 293, 150],
      [175, 1434, 340, 156],
      [180, 1536, 403, 160],
      [185, 1617, 464, 162],
      [190, 1671, 508, 166],
      [195, 1701, 533, 167],
      [200, 1710, 540, 168],
    ],
  },
  {
    title: "整理原生结构",
    ext: "py",
    keys: [
      [199, 720, 540, 118],
      [205, 786, 579, 122],
      [210, 880, 638, 127],
      [215, 1006, 694, 132],
      [220, 1160, 749, 138],
      [225, 1333, 794, 142],
      [230, 1513, 795, 150],
      [235, 1680, 755, 156],
      [240, 1830, 695, 160],
      [245, 1968, 635, 164],
      [250, 2065, 580, 166],
      [255, 2123, 551, 167],
      [260, 2140, 540, 168],
    ],
  },
];
const track = (f: number, frames: number[], values: number[]) =>
  interpolate(f, frames, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const Folder = () => (
  <g transform="translate(596,438)">
    <path
      fill="url(#tab)"
      d="M0 70V24Q0 0 24 0H69Q78 0 87 8L103 20H225Q248 20 248 43V70Z"
    />
    <rect y="37" width="248" height="167" rx="22" fill="url(#blue)" />
    <rect
      x="9"
      y="174"
      width="230"
      height="10"
      rx="5"
      fill="#acf1ff"
      opacity=".24"
    />
    <rect
      x="11"
      y="185"
      width="226"
      height="7"
      rx="4"
      fill="#47accd"
      opacity=".16"
    />
  </g>
);
const Sheet = ({ ext }: { ext: string }) => (
  <g transform="translate(-84,-103)">
    <path
      d="M16 0H117L168 50V187Q168 206 149 206H19Q0 206 0 187V19Q0 0 16 0"
      fill="url(#paper)"
    />
    <path fill="#dce4d3" opacity=".75" d="M117 0V35Q117 50 132 50H168Z" />
    <path
      d="M34 71H131M34 89H131M34 106H92"
      stroke="#bdc4b6"
      strokeLinecap="round"
      strokeWidth="5"
    />
    <text
      x="84"
      y="171"
      textAnchor="middle"
      fontFamily="Times New Roman,serif"
      fontWeight="normal"
      fontStyle="italic"
      fontSize="54"
      fill="#547b0c"
      textLength={ext === "json" ? 72 : ext === "py" ? 43 : 55}
      lengthAdjust="spacingAndGlyphs"
    >
      {ext}
    </text>
  </g>
);

export const FolderReveal = () => {
  const f = useCurrentFrame();
  // Pan and dolly together. The cursor stays attached to the folder.
  const pan =
    track(
      f,
      [
        238, 245, 250, 255, 260, 265, 270, 275, 280, 285, 290, 295, 300, 305,
        310, 315, 320,
      ],
      [
        0, 4, 13, 33, 61, 98, 142, 190, 238, 287, 330, 369, 400, 419, 433, 439,
        440,
      ],
    ) / 440;
  const zoom = 1 - 0.08 * pan;
  const move = track(
    f,
    [12, 16, 20, 24, 28, 32, 36, 40, 44, 48],
    [0, 0.014, 0.08, 0.2, 0.37, 0.57, 0.76, 0.9, 0.98, 1],
  );
  const press = track(f, [55, 60, 63, 69], [1, 0.91, 0.91, 1]);
  return (
    <AbsoluteFill style={{ background: "black" }}>
      <Img
        src={staticFile("silk.svg")}
        style={{ position: "absolute", width: "100%" }}
      />
      <svg
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", width: "100%" }}
      >
        <defs>
          <linearGradient id="tab" x2="0" y2="1">
            <stop stopColor="#39b6da" />
            <stop offset="1" stopColor="#007fac" />
          </linearGradient>
          <linearGradient id="blue">
            {["#73c9ed", "#85d4f6", "#85d4f6", "#6abfe6"].map((c, i) => (
              <stop key={i} offset={[0, 0.12, 0.85, 1][i]} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id="paper" x2="1" y2="1">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#dbe2d4" />
          </linearGradient>
        </defs>
        <g
          transform={`translate(${1280 - 440 * pan} 540) scale(${zoom}) translate(-1280 -540)`}
          fill="white"
          fontFamily="SimSun, Songti SC, Noto Serif CJK SC, serif"
          fontWeight="bold"
          fontSize={36}
        >
          {files.map(({ keys, title, ext }) => {
            if (f < keys[0][0]) return null;
            const read = (n: number, at = f) =>
              track(
                at,
                keys.map((k) => k[0]),
                keys.map((k) => k[n]),
              );
            // Approximate shutter integration from the local velocity.
            const blurX = Math.abs(read(1, f + 1) - read(1, f - 1)) * 0.105;
            const blurY = Math.abs(read(2, f + 1) - read(2, f - 1)) * 0.105;
            const moving = blurX + blurY > 0.3;
            const finish = keys[keys.length - 1][0];
            return (
              <g key={ext} transform={`translate(${read(1)} ${read(2)})`}>
                {moving && (
                  <filter id={ext}>
                    <feGaussianBlur stdDeviation={`${blurX} ${blurY}`} />
                  </filter>
                )}
                <g
                  filter={moving ? `url(#${ext})` : undefined}
                  transform={`scale(${read(3) / 168})`}
                >
                  <Sheet ext={ext} />
                </g>
                <text
                  transform="translate(0 145) skewX(-15)"
                  opacity={track(f, [finish - 11, finish], [0, 1])}
                  stroke="white"
                  strokeWidth=".7"
                  textAnchor="middle"
                  textLength={ext === "md" ? 170 : ext === "json" ? 245 : 221}
                  lengthAdjust="spacingAndGlyphs"
                >
                  {title}.{ext}
                </text>
              </g>
            );
          })}
          <Folder />
          <text
            transform="translate(720 688) skewX(-15)"
            textAnchor="middle"
            stroke="white"
            strokeWidth=".7"
            fontSize={39}
            textLength={197}
            lengthAdjust="spacingAndGlyphs"
          >
            参考工程分析
          </text>
          <path
            transform={`translate(${890 - 76 * move} ${674 - 63 * move}) scale(${press})`}
            d="M0 0V51L13 39L23 59L32 55L22 34H42Z"
            stroke="white"
            strokeWidth={2.6}
            strokeLinejoin="round"
            fill="#090903"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
