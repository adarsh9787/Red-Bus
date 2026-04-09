  function createcard(title, cname, views, monthsold, duration,thumbnail){
    let viewstr
    if (views<100000){
         viewstr = view/1000 + "K";
    }
    else if(views>1000000){
         viewstr = view/100000 + "M";
    }  
    else{
        viewstr = views/1000 + "K";

    }
    let html =   <div class="card">
            <div class="img">
                <img src="${thumbnail}"
                alt="">
                
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cname} . ${viewstr}views . ${monthsold} month ago </p>
            </div>
        </div>
  }