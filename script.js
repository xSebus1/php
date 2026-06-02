const inputs = document.querySelectorAll("input");

for(const input of inputs){
    input.addEventListener('mouseover', (ev) => {
        const grandfather = ev.target.parentElement.parentElement.parentElement.parentElement.parentElement
        const hr = grandfather.querySelector('hr')
        hr.style.background = "linear-gradient(to right, #7fff5f, #f3f035)";
    })
    
    input.addEventListener('mouseout', (ev) => {
        const grandfather = ev.target.parentElement.parentElement.parentElement.parentElement.parentElement
        const hr = grandfather.querySelector('hr')
        hr.style.background = "linear-gradient(to right, #ff7e5f, #f34235)";
    })
}