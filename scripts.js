let borderColor = ['red', 'blue', 'green', 'plum', 'grey', 'yellow', 'white', 'indigo', 'purple', 'brown', 'orange'];
let bgColor = borderColor;
document.write('<div style="text-align: center; width: 70%; margin: 0 auto">');
for (let i = 1; i <= 10; i++) {


    document.write(`<div style="border: 5px solid ${borderColor[i - 1]}; display: inline-block; margin: 0 10px 10px 0; font: 21px cursive; width: 170px">`);
    document.write(`<b style="display: block; background: ${bgColor[i - 1]}; font: bold 20px cursive;">${i} *</b>`)
    for (let j = 1; j <= 10; j++) {
        document.write(`${i} * ${j} = ${i * j}<br>`);

    } 
    document.write('</div>');
}

document.write('</div>');