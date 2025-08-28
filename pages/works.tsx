// pages/works.tsx
import { useCallback, useEffect, useMemo, useState } from "react";
import Layout from "@/components/Layout";
import Navigator from "@/components/Navigator";
import DialogueBox from "@/components/DialogueBox";
import SideMenu, { MenuItem } from "@/components/SideMenu";
import Modal from "@/components/Modal";

import { sceneBackgrounds, sceneLines } from "@/lib/scenes";
import { workCategories, WorkCategoryKey, WorkItem } from "@/lib/works";

export default function Works() {
  // ステップ制御
  const [navVisible, setNavVisible] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  // 階層状態（null = カテゴリ一覧、key = そのカテゴリの作品一覧）
  const [activeCat, setActiveCat] = useState<WorkCategoryKey | null>(null);

  // モーダル
  const [open, setOpen] = useState(false);
  const [currentWork, setCurrentWork] = useState<WorkItem | null>(null);

  // 入場アニメ順
  useEffect(() => {
    const t = setTimeout(() => setNavVisible(true), 200);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!navVisible) return;
    const t = setTimeout(() => setShowDialogue(true), 420);
    return () => clearTimeout(t);
  }, [navVisible]);

  const onLineComplete = useCallback(() => setMenuVisible(true), []);

  // --- util: href からハッシュ（#以降）だけ安全に抜き出す ---
  const getHash = (href: string | null) => {
    if (!href) return "";
    if (href.startsWith("#")) return href.slice(1);
    const i = href.lastIndexOf("#");
    if (i >= 0) return href.slice(i + 1);
    return href.replace(/^[#/]+/, "");
  };

  // --- util: 安全にカテゴリ取得 ---
  const getCategory = useCallback((key: string | null | undefined) => {
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(workCategories, key)) {
      return workCategories[key as WorkCategoryKey];
    }
    return null;
  }, []);

  // カテゴリ一覧アイテム
  const categoryItems: MenuItem[] = useMemo(() => {
    const order: WorkCategoryKey[] = ["homepage", "lp", "game", "ai", "saas"];
    const exists = order.filter((k) =>
      Object.prototype.hasOwnProperty.call(workCategories, k)
    );
    return exists.map((k) => ({
      href: `#${k}`,
      title: workCategories[k].label,
      subtitle: "作品を表示",
    }));
  }, []);

  // 作品一覧アイテム（+ 戻る）
  const workItemsForActive: MenuItem[] = useMemo(() => {
    const cat = getCategory(activeCat as unknown as string);
    if (!cat) return [];
    const works: MenuItem[] = cat.items.map((w, i) => ({
      href: `#work-${i}`,
      title: w.title,
      subtitle: "プレビューを開く",
    }));
    // 末尾に「カテゴリ選択に戻る」
    works.push({
      href: "#back",
      title: "カテゴリ選択に戻る",
      subtitle: "一覧へ戻る",
    });
    return works;
  }, [activeCat, getCategory]);

  // 表示するメニュー内容（同一カードで切替）
  const menuTitle = activeCat
    ? `${getCategory(activeCat as unknown as string)?.label ?? ""} の作品`
    : "カテゴリー";

  const menuItems = activeCat ? workItemsForActive : categoryItems;

  // クリック分岐（同一カード内）
  const handleMenuClick = useCallback(
    (rawHref: string) => {
      const h = getHash(rawHref);

      // カテゴリ階層の場合 → 作品階層へ
      if (!activeCat) {
        const cat = getCategory(h);
        if (!cat) return;
        setActiveCat(h as WorkCategoryKey);
        return;
      }

      // 作品階層での操作
      if (h === "back") {
        setActiveCat(null);
        return;
      }

      // work-n
      const cat = getCategory(activeCat as unknown as string);
      if (!cat) return;
      const idx = Number(h.replace("work-", ""));
      const w = cat.items[idx];
      if (!w) return;
      setCurrentWork(w);
      setOpen(true);
    },
    [activeCat, getCategory]
  );

  const closeModal = useCallback(() => setOpen(false), []);

  // Navigator のクラス切替（モーダル時は左に寄せる）
  const navigatorDockLeft = open;

  return (
    <Layout title="iNK PORTAL | Works" bgImage={sceneBackgrounds.works}>
      <div className="aa-stage">
        {/* キャラ */}
        <div
          className={`aa-navi ${
            navVisible ? "aa-navi--visible" : "aa-navi--hidden"
          } ${navigatorDockLeft ? "aa-navi--dockLeft" : ""}`}
        >
          <Navigator />
        </div>

        {/* 右メニュー（同一カードでレベル切替） */}
        <div
          className="aa-menuDock"
          onClickCapture={(e) => {
            const t = e.target as HTMLElement;
            const link = t.closest(".aa-menu__link") as HTMLElement | null;
            if (!link) return;
            const href =
              link.getAttribute("href") || link.getAttribute("data-href");
            if (!href) return;
            e.preventDefault();
            handleMenuClick(href);
          }}
        >
          <SideMenu
            show={menuVisible}
            items={menuItems}
            title={menuTitle}
            // 作品階層ではアクティブ表示は不要なので undefined
            activeHref={!activeCat ? undefined : undefined}
          />
        </div>

        {/* セリフ（タイプ） */}
        {showDialogue && (
          <DialogueBox
            speaker="ナビゲーター"
            text={sceneLines.works}
            onComplete={onLineComplete}
          />
        )}

        {/* モーダル（作品プレビュー） */}
        <Modal open={open} title={currentWork?.title} onClose={closeModal}>
          {currentWork && (
            <iframe
              className="aa-modal__iframe"
              src={currentWork.url}
              title={currentWork.title}
              loading="lazy"
            />
          )}
        </Modal>
      </div>
    </Layout>
  );
}
