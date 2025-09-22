let Rayquaza = 1000;
let Arceus = 1000;

const ataque_Rayquaza1 = () => {
    Rayquaza -= 100;
    console.log(`Vida Rayquaza: ${Rayquaza}`);
};

const ataque_Rayquaza2 = () => {
    Rayquaza -= 200;
    console.log(`Vida Rayquaza: ${Rayquaza}`);
};

const ataque_Arceus1 = () => {
    Arceus -= 100;
    console.log(`Vida Arceus: ${Arceus}`);
};

const ataque_Arceus2 = () => {
    Arceus -= 150;
    console.log(`Vida Arceus: ${Arceus}`);
};


ataque_Rayquaza1();
ataque_Arceus2();
ataque_Arceus2();
