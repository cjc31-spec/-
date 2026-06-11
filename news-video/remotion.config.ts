import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// 自動生成したBGMは assets/ に置くため、staticFile の参照先を assets に向ける
Config.setPublicDir("assets");
// 30fps / 1920x1080 のmp4。音声も含めて書き出す。
Config.setCodec("h264");
// 音声品質を確保（音割れ対策はBGM生成側で-3dB正規化済み）
Config.setAudioCodec("aac");
