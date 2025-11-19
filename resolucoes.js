function atividade1(){
 let metro = prompt('Metros: ')
 let resultado = metro * 100
 alert( metros + 'é equivalente a ' + resultado + ' cm ')   
}
function atividade2() {
 let lado = prompt('valor: ')
 let area = lado * lado
 let dobro = area * 2
 alert ( 'A area do quadrado é: '+ area + '\n' + 'dobro da área: ' + dobro )
}
function atividade3() {
    let ValorHora = prompt('valor por Hora R$ ')
    let horasTrabalhadas = prompt('Horas trabalhadas: ')
    let salario = (ValorHora * horasTrabalhadas) * 30
    alert('Salario R$ ' + salario)
}
function atividade4() {
    
       
        let fahrenheit = prompt('Digite a temperatura em Fahrenheit:');

        let celsius = (fahrenheit - 32) * 5 / 9;
        fahrenheit = Number(fahrenheit);

        

        
        alert(`${fahrenheit}°F é equivalente a ${celsius.toFixed(2)}°C.`);
} 
function atividade5(){
    let num1 = parseInt(prompt("Digite o primeiro número inteiro:"));
        let num2 = parseInt(prompt("Digite o segundo número inteiro:"));
        let num3 = parseFloat(prompt("Digite um número real:"));

        
        let resultadoA = (2 * num1) * (num2 / 2);

        
        let resultadoB = (3 * num1) + num3;

       
        let resultadoC = Math.pow(num3, 3); // ou num3 ** 3

       
        alert(
            `Resultados:\n\n` +
            `a) O produto do dobro do primeiro com metade do segundo é: ${resultadoA}\n` +
            `b) A soma do triplo do primeiro com o terceiro é: ${resultadoB}\n` +
            `c) O terceiro elevado ao cubo é: ${resultadoC}`
        );
}
function atividade6(){
        let altura = parseFloat(prompt("Digite sua altura em metros :"));

       
        let pesoIdeal = (72.7 * altura) - 58;

        
        alert(`Seu peso ideal é: ${pesoIdeal.toFixed(2)} kg`);
}
function atividade7(){
      let celsius = prompt('Digite a temperatura em Celsius:');

        let Fahrenheit = (celsius * 9/5) + 32;

        alert(`${celsius}°C equivalem a ${fahrenheit.toFixed(2)}°F.`);
}
function atividade8(){
    let raio = parseFloat(prompt("Digite o raio do círculo:"));

       
        let area = Math.PI * Math.pow(raio, 2);

 
        alert(`A área do círculo é: ${area.toFixed(2)}`);
}
function atividade9(){
    let n1 = prompt("Digite a 1ª nota:");
        let n2 = prompt("Digite a 2ª nota:");
        let n3 = prompt("Digite a 3ª nota:");
        let n4 = prompt("Digite a 4ª nota:");

        
        let media = (n1 + n2 + n3 + n4) / 4;

       
        alert(`A média das notas é: ${media.toFixed(2)}`);
}
function atividade10(){
     let num1 = prompt("Digite o primeiro número:");
        let num2 = prompt("Digite o segundo número:");

        let soma = num1 + num2;
        let resultado = soma
        alert(`A soma entre ${num1} e ${num2} é: ${soma}`);
}