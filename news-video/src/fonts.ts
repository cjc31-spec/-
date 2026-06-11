/**
 * 日本語フォント Noto Sans JP をローカルの可変フォントから読み込む。
 * レンダリング時に外部ネットワークへ依存しないよう assets/fonts に同梱している。
 * 登録される font-family 名は "Noto Sans JP" で theme.ts の FONT_FAMILY と一致する。
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const fontFamily = "Noto Sans JP";

loadFont({
  family: fontFamily,
  url: staticFile("fonts/NotoSansJP.ttf"),
  // 可変フォント (wght 100–900) なので全ウェイトをこの1ファイルで賄う
  weight: "100 900",
});
