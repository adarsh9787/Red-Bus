fetch("https://dummyjson.com/products")
.then(res=>res.json())
.then(data=>{

let output = "";

// 1. Ensure 'data' is actually an array
if (Array.isArray(data)) {
    data.forEach(job => {
        // 2. Use a template literal to build the string
        output += `
            <div class="job">
                <h3>${job.title}</h3>
                <p>${job.company}</p>
                <p>${job.location}</p>
                <p>${job.salary}</p>
                <button>Apply</button>
            </div>
        `;
    });
    
    // 3. Inject it into your HTML container
    document.getElementById('display-container').innerHTML = output;
} 


document.getElementById("jobList").innerHTML=output;

});