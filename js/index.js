
var mins=1;
var sec = 30;
var counter=setInterval(function(){
    if(mins==0&&sec==0)
    {
        document.getElementById("timer").innerHTML="time is out";
        clearInterval(counter);
        checkanswer();

    }
    else if(sec==0)
    {
        mins--;
        sec=59;
    }

    else
    {
        sec--;
    }
    if(sec<10)
    {
       
        document.getElementById("timer").innerHTML="Left Time "+"= "+mins + " : " +"0"+sec;
    }
    else
    {
        document.getElementById("timer").innerHTML="Left Time "+"= "+mins + " : " +sec;
    }



},1000)
class Employee {
    constructor(fname, lname, age, salary) {
        this.fname = fname;
        this.lname = lname;
        this.age = age;
        this.salary = salary;
        this.fullname = function () {

            return this.fname + " " + this.lname;

        };
    }
}




class Questions{
    constructor(questionid,questiontitle,queopt1,queopt2,queopt3,queopt4,answer){

            this.questionid=questionid;
            this.questiontitle=questiontitle;
            this. queopt1=queopt1;
            this. queopt2=queopt2;
            this.queopt3=queopt3;
            this.queopt4=queopt4;
            this.answer=answer;
    }
}
var q1=new Questions("q1","what is your name?","omar","khaled","basem","hasem","omar");
var q2=new Questions("q2","what is your age?","20","22","23","24","23");
var q3=new Questions("q3","what is your jop?","developer","teacher","doctor","engineer","developer");

var questionsarray=[q1,q2,q3];
var output="";

for(i of questionsarray)
{

    output+=`<h2>${i.questionid} : ${i.questiontitle}</h2>
    <input type="radio" name="${i.questionid}" value="${i.queopt1}">${i.queopt1}<br>
    <input type="radio" name="${i.questionid}" value="${i.queopt2}">${i.queopt2}<br>
    <input type="radio" name="${i.questionid}" value="${i.queopt3}">${i.queopt3}<br>
    <input type="radio" name="${i.questionid}" value="${i.queopt4}">${i.queopt4}<br><br>
    
    `
   
}
function checkanswer(e)
{
    
    if(e) e.preventDefault();
    clearInterval(counter);
    var score=0;
    for(i of questionsarray)
    {
        var selected=document.querySelector(`input[name="${i.questionid}"]:checked`);
        if(selected)
        {
            var useranswer=selected.value;
             if(useranswer==i.answer)
            {
                score++;
            }

        }
       
    }
   

    document.body.removeChild(document.forms["form1"]);
    var result=document.getElementById("result");

    result.classList.add("result");
    if(score>=questionsarray.length/2)
    {
        result.innerHTML="congratulation you passed , your score is " +score;
        result.style.color="green";
    }
    else
    {
        result.innerHTML="sorry you failed , your score is " +score;
        result.style.color="red";
    }
    
    


    

}
document.getElementById("questions").innerHTML=output;
document.forms["form1"].addEventListener("submit",checkanswer);





   


