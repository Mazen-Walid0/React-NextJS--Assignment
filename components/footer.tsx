import Image from "next/image";

export function Footer() {
  return (
    <footer className="mx-4 mt-4 shrink-0 rounded-lg bg-[#6f008a] px-4 py-4 md:mx-[38px] md:mt-6 md:px-6">
      <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-[11px]">
          <Image src="/popup/footer-logo.svg" alt="" width={21} height={21} />
          <p className="text-xs leading-4 text-white">جميع الحقوق محفوظة ©2024</p>
        </div>

        <div className="flex items-center gap-[13px]">
          <Image src="/popup/footer-x.svg" alt="X" width={20} height={20} />
          <Image src="/popup/footer-mail.svg" alt="البريد" width={20} height={20} />
          <Image src="/popup/footer-phone.svg" alt="الهاتف" width={20} height={20} />
        </div>

        <div className="flex items-center gap-[17px] text-xs leading-4 text-white">
          <a href="#">سياسة الخصوصية</a>
          <a href="#">شروط الاستخدام</a>
        </div>
      </div>
    </footer>
  );
}
