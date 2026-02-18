const data = {
html:[
["HTML stands for?","Hyper Text Markup Language","High Text Machine","Home Tool","None",0],
["Tag for image?","<img>","<image>","<pic>","<src>",0],
["Tag for link?","<a>","<link>","<href>","<url>",0],
["Paragraph tag?","<p>","<para>","<text>","<pg>",0],
["Line break tag?","<br>","<lb>","<break>","<nl>",0],
["Largest heading?","<h1>","<h6>","<head>","<title>",0],
["List item tag?","<li>","<ul>","<ol>","<list>",0],
["Form tag?","<form>","<input>","<submit>","<data>",0],
["Table row tag?","<tr>","<td>","<th>","<row>",0],
["HTML is?","Markup Language","Programming","Database","Server",0]
],
java:[
["Java is?","Platform Independent","Platform Dependent","Markup","Database",0],
["Java file extension?",".java",".js",".class",".jav",0],
["Print statement?","System.out.println()","print()","echo()","log()",0],
["Keyword for class?","class","define","struct","object",0],
["JVM stands for?","Java Virtual Machine","Java Variable","Joint VM","None",0],
["Primitive type?","int","String","Array","Object",0],
["Loop example?","for","repeat","loop","iterate",0],
["Boolean values?","true/false","yes/no","1/0","on/off",0],
["Array index starts?","0","1","-1","2",0],
["Return keyword?","return","send","give","break",0]
],
python:[
["Python is?","Interpreted","Compiled","Markup","Database",0],
["Print function?","print()","echo()","log()","write()",0],
["List uses?","[]","{}","()","<>",0],
["Function keyword?","def","func","define","function",0],
["Comment symbol?","#","//","<!--","**",0],
["File extension?",".py",".pt",".python",".pyt",0],
["Dictionary uses?","{}","[]","()","<>",0],
["Loop keyword?","for","repeat","loop","iterate",0],
["Boolean values?","True/False","yes/no","1/0","on/off",0],
["Input function?","input()","scan()","get()","read()",0]
]
};
let q=[],i=0,score=0,timer,time=15,name="",sub="";
function startQuiz(){
    name=document.getElementById("name").value;
    sub=document.getElementById("subject").value;
    if(!name||!sub) return alert("Enter name & subject");
    q=data[sub]; i=0; score=0;
    document.getElementById("start").classList.add("hide");
    document.getElementById("quiz").classList.remove("hide");
    load();
}
function load(){
    clearInterval(timer); time=15;
    document.getElementById("timer").innerText="Time: 15";
    document.getElementById("score").innerText="Score: "+score;
    document.getElementById("question").innerText=q[i][0];
    let optDiv=document.getElementById("options");
    optDiv.innerHTML="";
    for(let j=1;j<=4;j++){
        let btn=document.createElement("button");
        btn.innerText=q[i][j];
        btn.onclick=()=>answer(j-1);
        optDiv.appendChild(btn);
    }
    timer=setInterval(()=>{
        time--;
        document.getElementById("timer").innerText="Time: "+time;
        if(time==0) next();
    },1000);
}
function answer(a){
    clearInterval(timer);
    if(a==q[i][5]) score++;
    next();
}
function next(){
    i++;
    if(i<q.length) load();
    else finish();
}
function finish(){
    document.getElementById("quiz").classList.add("hide");
    document.getElementById("result").classList.remove("hide");
    document.getElementById("final").innerText=
    name+" | "+sub.toUpperCase()+" | Score: "+score+"/10";
    let board=JSON.parse(localStorage.getItem("board"))||[];
    board.push({name,sub,score});
    board.sort((a,b)=>b.score-a.score);
    board=board.slice(0,5);
    localStorage.setItem("board",JSON.stringify(board));
    let list=document.getElementById("board");
    list.innerHTML="";
    board.forEach(p=>{
        let li=document.createElement("li");
        li.innerText=p.name+" | "+p.sub.toUpperCase()+" | "+p.score;
        list.appendChild(li);
    });
}
