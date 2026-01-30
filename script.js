 const form=document.querySelector('form')
 //this use case give enpty value
 //const Height=parseInt(document.querySelector('#Height').value)

 form.addEventListener('submit', function(e){
    e.preventDefault()
    const Height=parseInt(document.querySelector('#Height').value)
    const Weight=parseInt(document.querySelector('#Weight').value)
    const Result=document.querySelector('#Result')

    if(Height===''||Height<0||isNaN(Height)){
        Result.innerHTML=`Please give a valid Height ${Height}`;

    }
      else if(Weight===''||Weight<0||isNaN(Weight)){
        Result.innerHTML=`Please give a valid Weight ${Weight}`;
      }
      else{
        const bmi=(Weight/((Height*Height)/10000)).toFixed(2)
        let category="";
        if(bmi<18.6){
            category="Underweight";
        }
        else if(bmi>=18.6&&bmi<=24.9){
            category="Normal";

        }
        else{
            category="Overweight";
        }
        //show the result
        Result.innerHTML=`<span> ${bmi}</span> <br><b>Category:${category}</b>`;
      }



 });
