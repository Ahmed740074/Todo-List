let inputAll =document.getElementById('inputAll');
let submit =document.getElementById('submit');
let mood = "create";
let mod ;
//save in locaStorege
let dataPro;
if(localStorage.prudct !=null){
    dataPro = JSON.parse(localStorage.prudct);
}else{
 dataPro =[];
}
submit.onclick = function(){
 let dataSmall = {
    inputAll:inputAll.value,
    
 }
    if(mood ==="update"){
        dataPro[mod] = dataSmall;
        submit.innerHTML ="Create";
        mood = 'create';
    }else{
         dataPro.push(dataSmall);
    }
 localStorage.setItem('prudct',JSON.stringify(dataPro));
 dataShow();
 clearData();
}
// Setub Data
function dataShow(){
   let table = '';
   for(let i=0; i<dataPro.length;i++){
    table +=`
    <tr>                <td>${i+1}</td>   
                        <td>${dataPro[i].inputAll}</td>
                        <td><button onclick="upadte1(${i})">update</button></td>
                        <td><button onclick="delete1(${i})">delete</button></td>
                    </tr>
    `
   }
   document.getElementById('tbody').innerHTML =  table;

}
dataShow();
//clear Data at input
function clearData(){
    inputAll.value = '';
}

//delete data at on List
function delete1(i){
    dataPro.splice(i,1);
    JSON.stringify(localStorage.dataPro);
    dataShow()
}
// update items

function upadte1(i){
    inputAll.value =dataPro[i].inputAll;
    submit.innerHTML='Update';
    mod=i;
    mood ='update';
    scroll({
        top:'0',
        behavior:'smooth'
    })
}
localStorage.clear()