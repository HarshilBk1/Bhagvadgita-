
// let slidebar = document.getElementById('list');
// const getLists = () => {

//     fetch('https://vedicscriptures.github.io/chapters').then((res) => {
//         return res.json()
//     }).then((data) => {
//         console.log('Data', data);


//         const ul = document.getElementById('list');
//         let str = "";

        
//         data.forEach(chepter => {
//             str += `<li class = "mb-3 ps-3">
//                         <a href = "" onclick ="showChepters(${chepter.chapter_number}); return false;" >${chepter.name}</a>
//                     </li>`;
//         });
//         ul.innerHTML = str;

//     }).catch((error) => {
//         console.log('ERROR', error);
//     })
// }
// getLists();

//  const row= document.getElementById('row');
//  const container = document.getElementById('container');
// function showChepters(chapter_number){
//     container.style.display = 'block';
//     fetch(`https://vedicscriptures.github.io/chapters`).then((res) =>{
//         return res.json()
//     }).then((chepter => {
//         const ele = chepter.find(chepter => chepter.chapter_number === chapter_number);

//             console.log('data',chepter);

        
//         if (!ele) {
//             row.innerHTML = `<p>Chapter not found!</p>`;
//         return;
//         }

        
//         let str = "";
//             str += `


//                 <div class="col-12">
//                     <h3>Chepter : -   ${ele.chapter_number}</h3>
//                 </div>
//                 <div class="col-12 " style="color: #7D240F;">
//                     <hr>
//                 </div>
//                 <div class="col-12">
//                     <h2 class="text-center" style="color: #7D240F;">${ele.translation}(${ele.name}) </h2>
//                 </div>
//                 <div class="col-12 mt-3">
//                     <p>"${ele.summary.en}"</p>
//                     <p>"${ele.summary.hi}"</p>
//                 </div>
//                 <div class = "col-12">
//                     <button class = "slok ">
//                         View Slok <img src = "./Images/down.png">
//                     </button>

//                 </div>
            
//             `;

//             row.innerHTML = str;
        
       
    
//     }


//     )).catch((error)=>{
//         console.log('error',error);
        
//     })

// }



let slidebar = document.getElementById('list');
const getLists = () => {

    fetch('https://vedicscriptures.github.io/chapters').then((res) => {
        return res.json()
    }).then((data) => {
        console.log('Data', data);


        const ul = document.getElementById('list');
        let str = "";

        
        data.forEach(chepter => {
            str += `<li class = "mb-3 ps-3">
                        <a href = "#dataLink" onclick ="showChepters(${chepter.chapter_number}); return false;" >${chepter.name}</a>
                    </li>`;
        });
        ul.innerHTML = str;

    }).catch((error) => {
        console.log('ERROR', error);
    })
}
getLists();

 const row= document.getElementById('row');
 const container = document.getElementById('container');
function showChepters(chapter_number){
    container.style.display = 'block';
    fetch(`https://vedicscriptures.github.io/chapters`).then((res) =>{
        return res.json()
    }).then((chepter => {
        const ele = chepter.find(chepter => chepter.chapter_number === chapter_number);

            console.log('data',chepter);

        
        if (!ele) {
            row.innerHTML = `<p>Chapter not found!</p>`;
        return;
        }

        
        let str = "";
            str += `


                <div class="col-12" id="dataLink">
                    <h3>Chepter : -   ${ele.chapter_number}</h3>
                </div>
                <div class="col-12 " style="color: #7D240F;">
                    <hr>
                </div>
                <div class="col-12">
                    <h2 class="text-center" style="color: #7D240F;">${ele.translation}(${ele.name}) </h2>
                </div>
                <div class="col-12 mt-3">
                    <p>"${ele.summary.en}"</p>
                    <p>"${ele.summary.hi}"</p>
                </div>
                <div class = "col-12">
                    <button class = "slok "  onclick="viewSloks(${ele.chapter_number}, ${ele.verses_count})">
                        View Slok <img src = "./Images/down.png">
                    </button>

                </div>
            
            `;

            row.innerHTML = str;
        
       
    
    }


    )).catch((error)=>{
        console.log('error',error);
        
    })

}


function viewSloks(chapter_number, verses_count) {
  slokRow.innerHTML = `
    <div class="col-12">
      <h3>Chapter : ${chapter_number} (Slok)</h3>
      <hr>
      <p>Loading sloks...</p>
    </div>
  `;

  const slokPromises = [];


   for (let i = 1; i <= verses_count; i++) {
    const url = `https://vedicscriptures.github.io/slok/${chapter_number}/${i}`;
    slokPromises.push(
      fetch(url)
        .then(res => {
          if (!res.ok) throw new Error(`Slok ${i} not found`);
          return res.json();
        })
        .then(data => data)
        .catch(() => null) 
    );
  }

  Promise.all(slokPromises).then(sloks => {
    let html = `
      <div class="col-12">
        <h3>Chapter : ${chapter_number} (Sloks)</h3>
        <hr>
      </div>
    `;

    sloks.forEach((slok, index) => {
      if (slok) {
        html += `
          <div class="col-12 mt-3">
                   
                
                </div>
                
                <div class="col-12 text-center">
                    <h5>VERSE ${slok.verse}</h5>
                    <div class="smallLine mb-2">

                    </div>
                    <div class="slokFrame">
                        <p>
                                ${slok.slok}
                           
                        </p>
                    </div>
                </div>
               
        `;
      }
    });

    if (sloks.filter(s => s !== null).length === 0) {
      html += `<p class="text-danger">No sloks found for this chapter.</p>`;
    }

    slokRow.innerHTML = html;
  });
}






