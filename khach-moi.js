/* =========================================================
   Mã hóa tên khách mời (dùng chung cho index.html và tao-link.html)
   KHÔNG cần sửa file này. Nếu đổi SALT, mọi mã cũ trong config.js sẽ hết hiệu lực.
   ========================================================= */
(() => {
  const SALT = "the-graduate|";

  // Chuẩn hóa tên: gộp dấu tiếng Việt về một dạng, bỏ khoảng trắng thừa, tối đa 40 ký tự
  const clean = (s) => String(s || "").normalize("NFC").trim().replace(/\s+/g, " ").slice(0, 40);

  // Băm tên thành một mã ngắn (không dịch ngược ra tên được)
  function key(name) {
    const str = SALT + clean(name);
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  window.GuestKey = { clean, key };
})();
