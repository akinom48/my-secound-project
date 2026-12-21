function change(){
	var input=document.getElementById("user-id");
	var list=document.getElementById("namelist");
	var item=document.createElement("li");
	item.textContent=input.value;
	input.value="";
	list.append(item);
}