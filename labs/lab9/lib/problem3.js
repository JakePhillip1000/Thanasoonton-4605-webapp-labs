const ReadPlaces = async (placesFile) => {
    try {
        const response = await fetch(placesFile);

        if (response.ok) {
            const placesInfo = await response.json();
            const infoResult = placesInfo.results;

            const placeDiv = document.createElement("div");
            document.body.appendChild(placeDiv);

            for (let i = 0; i < infoResult.length; i++) {
                const restaurantPlace = infoResult[i];
                console.log(restaurantPlace);

                const restaurantPara = document.createElement("p");
                restaurantPara.style.margin = "0";

                const numberSpan = document.createElement("span");
                numberSpan.textContent = `${i + 1}. `;
                numberSpan.style.color = "black";

                const nameSpan = document.createElement("span");
                nameSpan.textContent = `name = ${restaurantPlace.name} `;
                nameSpan.style.color = "blue";

                const restaurantLocSpan = document.createElement("span");

                const latLocation = restaurantPlace.geometry.location.lat;
                const longLocation = restaurantPlace.geometry.location.lng;

                restaurantLocSpan.textContent =`location = ${latLocation}, ${longLocation}`;
                restaurantLocSpan.style.color = "green";
                restaurantLocSpan.style.display = "inline-block";
                restaurantLocSpan.style.marginLeft = "18px"

                restaurantPara.appendChild(numberSpan);
                restaurantPara.appendChild(nameSpan);
                ;
                const breaking = document.createElement("br");
                restaurantPara.appendChild(breaking);

                restaurantPara.appendChild(restaurantLocSpan);
                placeDiv.appendChild(restaurantPara);
            }
        } 
        
        else {
            const errorData = await response.json();
            console.log(`ERROR: ${errorData.status}`);
            throw new Error(`HTTP error: ${response.status}`);
        }
    } 
    catch (error) {
        console.log(`Error: ${error}`);
    } 
    finally {
        console.log("Operation Done");
    }
};

ReadPlaces("lib/places.json");
