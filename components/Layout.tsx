import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

type Props = {
  title?: string;
  description?: string;
  bgImage: string;
  children: ReactNode;
  showHomeBtn?: boolean;
};

export default function Layout({
  title = "iNK PORTAL",
  description = "Navigator-guided portfolio",
  bgImage,
  children,
  showHomeBtn = true
}: Props) {
  return (
    <div className="page">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description}/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <meta property="og:title" content={title}/>
        <meta property="og:description" content={description}/>
      </Head>

      <div className="page__bg">
        <Image src={bgImage} alt="" fill priority style={{ objectFit: "cover" }} />
      </div>
      <div className="page__veil" />

      <nav className="topnav">
        {showHomeBtn && <Link className="btn" href="/">ホーム</Link>}
        <Link className="btn" href="/works">作品</Link>
        <Link className="btn" href="/about">経歴</Link>
        <Link className="btn" href="/skills">スキル</Link>
        <Link className="btn" href="/contact">相談</Link>
      </nav>

      <main className="page__content">{children}</main>
    </div>
  );
}
