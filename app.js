function addCard(column){

    let input=document.getElementById(column+"Input");

    let value=input.value.trim();

    if(value==""){
        alert("Enter Task");
        return;
    }

    let card=document.createElement("div");
    card.className="card";

    let text=document.createElement("p");
    text.innerText=value;

    let left=document.createElement("button");
    left.innerText="⬅";

    let right=document.createElement("button");
    right.innerText="➡";

    let del=document.createElement("button");
    del.innerText="❌";

    card.append(text,left,right,del);

    document.getElementById(column).appendChild(card);

    input.value="";

  

    del.onclick=function(){
        card.remove();
    }

  

    right.onclick=function(){

        if(column=="backlog"){

            document.getElementById("progress").appendChild(card);
            column="progress";

        }

        else if(column=="progress"){

            document.getElementById("done").appendChild(card);
            column="done";

        }

    }

    

    left.onclick=function(){

        if(column=="done"){

            document.getElementById("progress").appendChild(card);
            column="progress";

        }

        else if(column=="progress"){

            document.getElementById("backlog").appendChild(card);
            column="backlog";

        }

    }

}