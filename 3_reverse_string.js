// Reverse String Using For Loop .....

const str = "vraj";

const ReverseStr = (str) =>{
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--){
        reversed += str[i];
    }

    console.log("Array was reversed = ", reversed);
};

ReverseStr(str);