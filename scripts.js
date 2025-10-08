const container=document.getElementById("container");
for(let i=1;i<=16;i++)
    for(let j=1;j<=16;j++)
    {
        const div=document.createElement('div');
        div.className='p'; 
        div.id=16*(j-1)+i;
        container.appendChild(div);
    }
var dir=0,alb,l=2,xf,yf;
let x=new Array(1000);
let y=new Array(1000);
begin();
function begin (){
    x[1]=8;
    y[1]=8;
    x[2]=7;
    y[2]=8;
    color(x[1],y[1],'green');
    [xf,yf]=gen();
    color(xf,yf,'red');
}
function color(c1,c2,culoare){
    document.getElementById(16*(c1-1)+c2).style.backgroundColor=culoare;
}
const myint=setInterval(act,120);
document.addEventListener("keydown",function(event){
    var tasta=event.keyCode;
    var tasta2=event.key;
    if(tasta==38|| tasta2=="w"){
        if(dir!=4){
            dir=3;
        }
    }
    else if(tasta==37|| tasta2=="a"){
        if(dir!=1){
            dir=2;
        }
    }
    else if(tasta==40|| tasta2=="s"){
        if(dir!=3){
            dir=4;
        }
    }
    else if(tasta==39|| tasta2=="d"){
        if(dir!=2)dir=1;
    }
})
function act (){
    document.getElementById("scor").innerHTML=l-1;
    if(dir==1)x[1]++;
    if(dir==2)x[1]--;
    if(dir==3)y[1]--;
    if(dir==4)y[1]++;
    if(dir!=0){
    alb=1;
    stop();
    fruct();
    if(alb)color(x[l],y[l],'white');
    if(l==2)color(8,8,'white');
    for(var i=l;i>=2;i--){
        x[i]=x[i-1];
        y[i]=y[i-1];
    }
    color(x[1],y[1],'green');
    }
}
function stop(){
    if(x[1]>16 || x[1]<1 || y[1]>16 || y[1]<1){
        window.alert("AI PIERDUT\n"+(l-1)+"PUNCTE");
        clearInterval(myint);
        document.location.reload();
    }
    for(let i=2;i<=l;i++)if(x[i]==x[1] && y[1]==y[i]){
        window.alert("AI PIERDUT\n"+(l-1)+"PUNCTE");
        clearInterval(myint);
        document.location.reload();
    }
}
function fruct(){
    if(x[1]==xf && y[1]==yf){
        [xf,yf]=gen();
        color(xf,yf,'red');
        alb=0;
        l++;
    }
}
function gen(){
    var ok=0;
    while(!ok){
        var xx=Math.floor(Math.random()*16)+1;
        var yy=Math.floor(Math.random()*16)+1;
        const juju=document.getElementById(16*(xx-1)+yy).style.backgroundColor;
        if(juju!='green' && juju!='red')ok=1;
    }
    return [xx,yy];
}
