import { useState, useCallback, useEffect } from "react";
import Layout from "@/components/Layout";
import Navigator from "@/components/Navigator";
import DialogueBox from "@/components/DialogueBox";
import SideMenu, { MenuItem } from "@/components/SideMenu";
import LoadingScreen from "@/components/LoadingScreen";
import { sceneBackgrounds, sceneLines } from "@/lib/scenes";

const items: MenuItem[] = [
  { href: "/works",  title: "作品を見る",  subtitle: "Web/アニメ/ブランディング 主要案件" },
  { href: "/about",  title: "経歴を知る",  subtitle: "歩み・受賞・メディア掲載" },
  { href: "/skills", title: "スキルを見る", subtitle: "得意分野・ツール・進め方" },
  { href: "/contact",title: "相談する",    subtitle: "無料相談・要件整理・見積" },
];

export default function Home() {
  // 段階フラグ
  const [navVisible, setNavVisible] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  // ④タイプ完了 → ⑤メニュー表示
  const onLineComplete = useCallback(() => setShowMenu(true), []);

  // ②ローディングが消えたら（背景のみ状態）、少し間をおいて③ナビをフェードIN
  const handleLoadingHide = useCallback(() => {
    // 背景だけが見える“間”を演出（お好みで 150〜400ms）
    setTimeout(() => setNavVisible(true), 200);
  }, []);

  // ③ナビがフェードIN完了後に④ダイアログ開始
  // CSSのトランジション時間(400ms)に合わせて発火
  useEffect(() => {
    if (navVisible) {
      const t = setTimeout(() => setShowDialogue(true), 420);
      return () => clearTimeout(t);
    }
  }, [navVisible]);

  return (
    <Layout title="iNK PORTAL | Home" bgImage={sceneBackgrounds.home} showHomeBtn={false}>
      {/* ①ローディング（消えたタイミングを受け取る） */}
      <LoadingScreen minDuration={1200} onHide={handleLoadingHide} />

      <div className="aa-stage">
        {/* ③ ナビキャラ：フェード制御 */}
        <Navigator visible={navVisible} />

        {/* ⑤ メニュー：タイプ完了後にフェード表示 */}
        <SideMenu show={showMenu} items={items} />

        {/* ④ ダイアログ（タイプライター） */}
        {showDialogue && (
          <DialogueBox
            speaker="Etsunobu"
            text={sceneLines.home}
            onComplete={onLineComplete}
          />
        )}
      </div>
    </Layout>
  );
}
