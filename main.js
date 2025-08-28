//Ciclo che stampa numeri da 1 a 100
for (let i = 1; i <= 100; ++i) {
     if ((i % 3 === 0) && (i % 5 === 0)){ //Ciclo che stampa FizzBuzz con i numeri multipli di 3 e 5
        console.log("FizzBuzz"); 
    } else if (i % 3 === 0){
        console.log("Fizz");  //Ciclo che stampa Fizz con i numeri multipli di 3
    } else if (i % 5 === 0){  //Ciclo che stampa Buzz con i numeri multipli di 5
        console.log("Buzz");
    }  else {
        console.log (i);
    }
}



