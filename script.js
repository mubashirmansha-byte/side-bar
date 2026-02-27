


const menubtn = document.querySelector(".menu");
const sidebar = document.querySelector(".sidebar");

// Open / Close Sidebar
menubtn.addEventListener("click", () => {
    sidebar.classList.toggle("showSidebar");
});

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
    if (!sidebar.contains(e.target) && !menubtn.contains(e.target)) {
        sidebar.classList.remove("showSidebar");
    }
});


// const menubtn = document.querySelector('.menu')
// const sidebar = document.querySelector('.sidebar')

// menubtn.addEventListener('click',()=>{
//     sidebar.classList.add('showSidebar');
// })
// document.addEventListener("click", (e) => {
//     if (!sidebar.contains(e.target) && !menubtn.contains(e.target)) {
//         sidebar.classList.remove("showSidebar");
//     }
// });

// const menubtn = document.querySelector(".menu");
// const sidebar = document.querySelector(".sidebar");

// // Open / Close Sidebar
// menubtn.addEventListener("click", () => {
//     sidebar.classList.toggle("showSidebar");
// });

// // Close sidebar when clicking outside
// document.addEventListener("click", (e) => {
//     if (!sidebar.contains(e.target) && !menubtn.contains(e.target)) {
//         sidebar.classList.remove("showSidebar");
//     }
// });
