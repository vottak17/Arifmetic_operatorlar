alert("Sizda xozir random sonlar chiqishni boshlendi😉");
let son = Math.floor(Math.random() * 100) + 1;
alert(`Random orqali chiqqan son:${son}`);
alert("Biz random sonni 2 ga kopaytirmoqchi va bolmoqchimiz!");
let umnoj = son * 2;
let delit = umnoj / 2;
let kamaytirish = Math.floor(delit / 3);
alert(`Random orqali chiqqan son: ${son} edi 
    Biz uni 2 ga kopaytirib ${umnoj} sonni chiqazdik,
    Va shu sonni 2 ga bolib:${delit} sonni chiqazdik,
    Va shu sonni 3 ga bolgandagi qoldiq: ${kamaytirish} sonni chiqardik `);
