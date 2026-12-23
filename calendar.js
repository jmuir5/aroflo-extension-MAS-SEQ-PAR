//calendar quick info 
window.addEventListener("load", async()=>{
    var jobs = []
    var columns = []

    var currentDay = ""
    var baseDayString = ""
    var currentTotal = 0
    

    const columnSize = 136
    
    while(true){
        //get positions, get jobs, sort jobs, count, display
        while(
            document.getElementById("aagBox")||
            document.getElementsByClassName("fc-event-inner fc-event-skin").length ==0||
            document.getElementsByTagName("h2")<5||
            !(document.getElementById("btnShowViewTypesLabel").innerText.includes("List")&&document.getElementById("btnShowViewTypesLabel").innerText.includes("Day by Resource"))
        ){//document.getElementsByClassName("walkme-icon-root-Launcher-39973 walkme-not-embed walkme-launcher-container walkme-launcher-container-id-39973").length==0){
            await new Promise(r => setTimeout(r, 10));
            //console.log("nothing to do")
        }

        var day =document.getElementsByTagName("h2")[0].childNodes[0].textContent.split(",")[0]//document.getElementsByClassName("walkme-icon-root-Launcher-39973 walkme-not-embed walkme-launcher-container walkme-launcher-container-id-39973")[0].parentElement.childNodes[0].textContent.split(",")[0]        
        var Peter = ["Peter Traish", 4, 4, -1]
        var Binod = ["Binod Timilsina", 0,0,-1]
        var Carlos = ["Carlos Moreno", 5, 3, -1]
        var Andrew = ["Andrew Burton", 5, 3, -1]
        if(day == "Monday"){
            Binod = ["Binod Timilsina", 0,0,-1]
            Andrew = ["Andrew Burton", 0, 0, -1]
        }
        if(day == "Tuesday"){
           
        }
        if(day == "Wednesday"){
            Peter = ["Peter Traish", 4, 2, -1]
        }
        if(day == "Thursday"){
            Peter = ["Peter Traish", 4, 2, -1]
            Binod = ["Binod Timilsina", 0,0,-1]
        }
        if(day == "Friday"){
           
        }
        
        //console.log(frame)
        var dict = [
            //mas - nsw
            Peter, ["Leo Oh", 4, 2, -1], ["Sandy Adhikari", 5, 3, -1], ["Eduardo Chiovato", 5, 3, -1], ["John Sleap", 4, 0, -1], ["Benji Le Her", 5, 3, -1],
            ["Otavio Palharini", 4, 4, -1], ["Gee Cruz", 5, 3, -1], ["Vini Moura", 4, 4, -1],["Nitesh Dhital", 0, 0, -1],["Arpan Bhandari", 4, 4, -1],Binod,
            Carlos, ["Adrian Miszkurka", 3, 3, -1], ["Alex Yazi", 4, 2, -1], ["Gustavo Vieira", 0, 0, -1],
            //premium - wa
            ["Ozgur Aytemur", 0, 0, -1], ["Phill Poustie", 4, 4, -1], ["Damian Heath", 4, 4, -1], 
            //seq - qld
            Andrew,["William Watt",5, 5, -1],["Mark Mason",5, 3, -1],["Dimitar Milosevski", 6, 2, -1],["Dart Carvalho", 0, 0, -1], ["Matt Gillard", 0, 0, -1],
            //alpha - nsw
            ["David Miles", 6, 2, -1], ["Aaron Pena", 5, 3, -1],["Dylan Miles", 5, 3, -1], ["Tony Scalone", 4, 4, -1], ["Ron Richards", 5, 3, -1], ["Pavel Guba", 5, 3, -1], 
            ["Luiz Santana", 5, 3, -1], ["Mark Reardon", 4, 4, -1], ["Sam Hornsey", 5, 3, -1], ["Douglas Herbert", 5, 3, -1], 
            ["Shane Van Der Hoek", 0, 0, -1], ["Darryl Diamond", 0, 0, -1],["James Campbell", 0, 0, -1], ["Corey Roberts", 0, 0, -1],
            //bunnies - nsw
            ["Rory Bebington", 4, 4, -1],["Ashley Dyson", 4, 4, -1],["Ronald Jakacki", 4, 4, -1],["Timothy Jesus", 4, 4, -1],["Tony King", 4, 4, -1],
            ["Daniel Nigro", 4, 4, -1],["Felipe Collor", 4, 4, -1],["Luan Viana", 4, 4, -1],["Santosh Paudel", 4, 4, -1],
            //Capital - ACT
            ["Tony Maybanks", 6, 2, -1],
            //Metro - Vic
            ["Amin Dehbandi", 7, 1, -1],["Greg Owen", 5, 3, -1],["Luke Zammit", 5, 3, -1],["Liam Ekeberg", 5, 3, -1],["Tomas Berger", 5, 3, -1],
            
            
            //office staff - NSW
            ["Adam Rogers", 0, 0, -1],["Chris Muir", 0, 0, -1],["Elke Paynter", 0, 0, -1],["Jane Bernaldo", 0, 0, -1],["Jessica Schauwecker", 0, 0, -1],
            ["Kim Choo", 0, 0, -1],["Mark Jamieson", 0, 0, -1],["Ryan Irlam", 0, 0, -1],["Veena Etcell", 0, 0, -1],
            //else
            ["Allison Duncombe", 0, 0, -1],["Ashley Dyson", 0, 0, -1],["Elle Vachon", 0, 0, -1],["Elle Vachon", 0, 0, -1],
            ["Elle Vachon", 0, 0, -1],["Jacob Mines", 0, 0, -1],["Josh Clark", 0, 0, -1],["Kennith Gilbert", 0, 0, -1],["Tori Flanagan", 0, 0, -1],
            ["Kennith Gilbert", 0, 0, -1],
            ["Kenny Goh", 0, 0, -1],["Luan Viana", 0, 0, -1],["Luke Zammit", 0, 0, -1],["Michaela Salaskova", 0, 0, -1],["Nancy Robinson", 0, 0, -1],
            ["Roman Salasek", 0, 0, -1]
        ];

        var dayOffFilteredText = ["holidays", "day off", "holiday", "no jobs", "public holiday", "sick", "no work", "not working", "easter"]
        var dayOffRegex = new RegExp( dayOffFilteredText.join( "|" ), "i");

        //data store for each column: [am jobs, pm jobs, any jobs, top position, left position, parts received, am modifier, pm modifier]
        var frame = []
        for(let i = 0; i<dict.length;i++){
            frame.push([0,0,0,0,0,0,-1000,-1000])
        }
        jobs = document.getElementsByClassName("fc-event-inner fc-event-skin")

        var current_col = 0
        var column_index = -1
        var uniqueJobs = []
        var globalTotalJobs = jobs.length
        var blocks = 0
        searchLoop:
        for (let i = 0; i < jobs.length; i++) {
            if(current_col!=jobs[i].getBoundingClientRect().x){
                column_index +=1
                current_col = jobs[i].getBoundingClientRect().x
                frame[column_index][3]=jobs[i].parentNode.offsetTop
                frame[column_index][4]=jobs[i].parentNode.offsetLeft
            }
            jobs[i].parentNode.style.top = jobs[i].parentNode.offsetTop + 75+"px"
            let title = jobs[i].title.split(",")
            let jobNumber = 0
            if(isNaN(parseInt(title[0]))){
                jobNumber = parseInt(title[1])
            }
            else jobNumber = parseInt(title[0])
            
            if(!isNaN(jobNumber)){
                uniqueJobs.indexOf(jobNumber) === -1 ? uniqueJobs.push(jobNumber) : console.log("This item already exists");
            }
            //uniqueJobs.push(jobNumber)
            if(jobs[i].innerText.includes("Parts Received")){
                frame[column_index][5]+=1
                
                
            }
            if(jobs[i].innerText.substring(0,5).includes("8:30a")||jobs[i].innerText.substring(0,5).includes("7:30a")||jobs[i].innerText.substring(0,2).includes("8a")){
                //console.log("found am job: "+jobs[i].innerText)
                frame[column_index][0]+=1
                if(jobs[i].childNodes[1].style.backgroundColor == "rgb(255, 153, 0)" ){
                    blocks+=1
                }
                
            }
            else if(jobs[i].innerText.substring(0,6).includes("12:30p")||jobs[i].innerText.substring(0,3).includes("12p")){
                //console.log("found pm job: "+jobs[i].innerText)
                frame[column_index][1]+=1
                if(jobs[i].childNodes[1].style.backgroundColor == "rgb(255, 153, 0)" ){
                    blocks+=1
                } 
            }
            else{
                for (let j = 0; j < jobs[i].childNodes.length; j++) {
                    if(jobs[i].childNodes[j].style.backgroundColor == "rgb(255, 153, 0)"||jobs[i].childNodes[j].style.backgroundColor == "#ff9900" ){
                        globalTotalJobs-=1

                        if(jobs[i].childNodes[j].innerText.includes("@@@:")){
                            console.log("found jobs changer symbol")
                            let amModifier = jobs[i].childNodes[j].innerText.split("@@@:")[1].split("/")[0]
                            let pmModifier = jobs[i].childNodes[j].innerText.split("@@@:")[1].split("/")[1]
                            if(amModifier!="?"){
                                if(amModifier[0]=="-"){
                                    amModifier = parseInt(amModifier.substring(1))
                                    frame[column_index][6] = (amModifier*-1)
                                }
                                else frame[column_index][6] = parseInt(amModifier)
                            }
                            if(pmModifier!="?"){
                                if(pmModifier[0]=="-"){
                                    pmModifier = parseInt(pmModifier.substring(1))
                                    frame[column_index][7] = (pmModifier*-1)
                                }
                                else frame[column_index][7] = parseInt(pmModifier)
                            }
                            
                            //frame[index0][6] = parseInt(jobs[i].childNodes[j].innerText.split("@@@:")[1].split("/")[0])
                            //frame[index0][7] = parseInt(jobs[i].childNodes[j].innerText.split("@@@:")[1].split("/")[1][0])
                        }
                        if(dayOffRegex.test(jobs[i].childNodes[j].innerText)){
                            frame[column_index][6] = 0
                            frame[column_index][7] = 0
                        }
                        /*if(jobs[i].childNodes[j].innerText.includes("Holidays:")){
                            frame[index0][6] = 0
                            frame[index0][7] = 0
                        }
                        if(jobs[i].childNodes[j].innerText.includes("Day Off:")){
                            frame[index0][6] = 0
                            frame[index0][7] = 0
                        }*/
                        //jobs[i].parentNode.style.top = jobs[i].parentNode.offsetTop + 75+"px"
                        continue searchLoop
                    }
                    
                }
                
                frame[column_index][2]+=1
                
                
            }
            //jobs[i].parentNode.style.top = jobs[i].parentNode.offsetTop + 75+"px"
            
            
            
        }
        //console.log(frame)
        //console.log(uniqueJobs)
        //console.log(uniqueJobs.length)

        var techlist = document.getElementsByClassName("fc-resourceName fc-col-res ui-widget-header")
        if (techlist.length==0) {
            techlist = document.getElementsByClassName("fc- fc-col-res ui-widget-header")
        }
        var offset = 0 
        var globalMaxJobs = 0
        breakpoint:
        for (let i = 0; i < techlist.length/2; i++) {
            var indexAbs = -1
            var currentLowestAbs = 9999
            
            for (let j = 0; j < frame.length; j++) {
                //console.log("tech "+i+" distance from frame "+j)
                //console.log(Math.abs(techlist[i].offsetLeft - frame[j][4]))
                
                if(Math.abs(techlist[i].offsetLeft - frame[j][4])<currentLowestAbs&&Math.abs(techlist[i].offsetLeft - frame[j][4])>0){
                    currentLowestAbs = Math.abs(techlist[i].offsetLeft - frame[j][4])
                    indexAbs = i
                    if(currentLowestAbs<50){
                        //dict[i][3]= indexAbs
                        for (let k = 0; k < dict.length; k++) {
                            if(techlist[i].title==dict[k][0]){
                                dict[k][3] = indexAbs-offset;
                                //console.log("i think "+techlist[i].title+" corresponds to frame "+j+" and dict entry "+k)
                                continue breakpoint
                            }
                            
                            else if(techlist[i].childNodes[1].childNodes[1].title==dict[k][0]){
                                dict[k][3] = indexAbs-offset;
                                //console.log("i think "+techlist[i].childNodes[1].childNodes[1].title+" corresponds to frame "+j+" and dict entry "+k)
                                continue breakpoint
                            }
                            
                        }
                    
                    }
                }
                
                
            } 
            offset+=1
        }

        
        var bigBox = jobs[0].parentNode.parentNode
        //var totalJobs = 0
        for (let i = 0; i < techlist.length/2; i++) {
            for (let j = 0; j < dict.length; j++) {
                if(i==dict[j][3]){

                    //totalJobs += frame[i][0]

                    var container=document.createElement('div')
                    var amText = document.createElement("p")
                    var pmText = document.createElement("p")
                    var anyText = document.createElement("p")
                    var partsText = document.createElement("p")
                    var totalText = document.createElement("p")

                    var amJobs = dict[j][1]
                    if(frame[i][6]>=0) amJobs = frame[i][6]
                    else if(frame[i][6]>=-999) amJobs = amJobs + frame[i][6]

                    var pmJobs = dict[j][2]
                    if(frame[i][7]>=0) pmJobs = frame[i][7]
                    else if(frame[i][7]>=-999) pmJobs = pmJobs + frame[i][7]

                    

                    amText.innerText = "AM: "+frame[i][0]+"/"+amJobs
                    amText.style.marginTop = "0px"
                    amText.style.marginBottom = "0px"
                    if(frame[i][0]<amJobs)amText.style.color ="blue"
                    else if(frame[i][0]==amJobs)amText.style.color ="green"
                    else amText.style.color ="red"

                    pmText.innerText = "PM: "+frame[i][1]+"/"+pmJobs
                    pmText.style.marginTop = "0px"
                    pmText.style.marginBottom = "0px"
                    if(frame[i][1]<pmJobs)pmText.style.color ="blue"
                    else if(frame[i][1]==pmJobs)pmText.style.color ="green"
                    else pmText.style.color ="red"

                    anyText.innerText = "ANY: "+frame[i][2]
                    anyText.style.marginTop = "0px"
                    anyText.style.marginBottom = "0px"
                    anyText.style.color = "#DAA520"

                    var totalJobs = amJobs+pmJobs

                    globalMaxJobs += totalJobs
                    
                    var partsPercent = (frame[i][5]/totalJobs)*100
                    
                    var partsTarget = 50
                    if(j==1) partsTarget = parseFloat(((4/7)*100).toFixed(2)) //leo
                    else if(j==4) partsTarget = (3/10)*100 //john

                    partsPercent = parseFloat(partsPercent.toFixed(2))
                    partsText.innerText = "Parts:\xa0"+partsPercent+"%"
                    partsText.style.marginTop = "0px"
                    partsText.style.marginBottom = "0px"
                    if (partsPercent==partsTarget)partsText.style.color ="green"
                    else if(partsPercent<partsTarget)partsText.style.color ="blue"
                    else partsText.style.color ="red"
                    //console.log("percent = "+partsPercent.toString())
                    //console.log("target = "+partsTarget.toString())

                    totalText.innerText= "TOTAL:"+(frame[i][0]+frame[i][1]+frame[i][2])+"/"+totalJobs
                    totalText.style.marginTop = "0px"
                    totalText.style.marginBottom = "0px"
                    if((frame[i][0]+frame[i][1]+frame[i][2])<(totalJobs))totalText.style.color ="blue"
                    else if((frame[i][0]+frame[i][1]+frame[i][2])==(totalJobs))totalText.style.color ="green"
                    else totalText.style.color ="red"

                    
                    container.style.position = "absolute"
                    container.style.top = frame[i][3]+"px"
                    container.style.left = frame[i][4]+"px"

                    container.id = "aagBox"
                    container.classList.add("aagBox")
                    container.classList.add(dict[j][0].replaceAll(" ","."))

                    container.appendChild(amText)
                    container.appendChild(pmText)
                    container.appendChild(anyText)
                    container.appendChild(partsText)
                    container.appendChild(totalText)

                    if(!frame[i][3]==0)bigBox.appendChild(container)
                    
                    break
                }
            }
        }
        var dateText = document.getElementsByTagName("h2")[0].childNodes[0].textContent
        var dateTextReconstructed = dateText.split(",")[0]+","+dateText.split(",")[1]+","+dateText.split(",")[2]
        if(baseDayString!=dateTextReconstructed){
            //currentDay = day
            baseDayString = dateTextReconstructed
            currentTotal = 0
        } 
        globalTotalJobs = uniqueJobs.length
        if (currentTotal!= globalTotalJobs){
            document.getElementsByTagName("h2")[0].childNodes[0].textContent =baseDayString+", Total: "+globalTotalJobs.toString() //+"/"+globalMaxJobs.toString()
            currentTotal = globalTotalJobs
        }
        
        
    }
})