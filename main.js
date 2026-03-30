// Foydalanuvchidan ma'lumotlarni olish
const name = prompt("Ismingizni kiriting:");
const surname = prompt("Familyangizni kiriting:");
const age = prompt("Yoshingizni kiriting:");
const address = prompt("Qayerda yashaysiz?");
const subject = prompt("Yoqtirgan faningiz qaysi?");

// Console ga chiqarish
console.log("Foydalanuvchi ma'lumotlari:");
console.log("Ism:", name);
console.log("Familya:", surname);
console.log("Yosh:", age);
console.log("Manzil:", address);
console.log("Yoqtirgan fan:", subject);







console.log(`
--- Foydalanuvchi ma'lumotlari ---
Ism: ${name}
Familya: ${surname}
Yosh: ${age}
Manzil: ${address}
Yoqtirgan fan: ${subject}
`);