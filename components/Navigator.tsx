import Image from "next/image";

export default function Navigator({ visible = true }: { visible?: boolean }) {
  return (
    <div className={`aa-navi ${visible ? "aa-navi--visible" : "aa-navi--hidden"}`}>
      <Image
        src="/images/navi-character.png"
        alt="Navigator"
        width={580}
        height={760}
        priority
        className="aa-navi__img"
      />
    </div>
  );
}
