document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registration-form");


    const messageBox = document.createElement("div");
    form.after(messageBox);


    const detailsBox = document.createElement("div");
    messageBox.after(detailsBox);


    const countBox = document.createElement("div");
    detailsBox.after(countBox);


    const closedEvents = ["Code Masters Workshop"];

   
    updateRegistrationCount();

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const fname = document.getElementById("name").value.trim();
        const lname = document.getElementById("lname").value.trim();
        const regNo = document.getElementById("regNo").value.trim();
        const email = document.getElementById("eid").value.trim();
        const category = document.getElementById("eventcategory").value;
        const eventName = document.getElementById("eventname").value;
        const participationType = document.getElementById("participationtype").value;
        const teamName = document.getElementById("teamname").value.trim();
        const teamSize = document.getElementById("teamsize").value;


        const namePattern = /^[A-Za-z]+$/;

        if (fname === "" || !namePattern.test(fname)) {
            alert("Enter valid first name");
            return;
        }

        if (lname === "" || !namePattern.test(lname)) {
            alert("Enter valid last name");
            return;
        }


        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!emailPattern.test(email)) {
            alert("Enter valid email");
            return;
        }


        if (category === "") {
            alert("Select event category");
            return;
        }


        if (eventName === "") {
            alert("Select event");
            return;
        }

        if (closedEvents.includes(eventName)) {
            alert("Registration closed for this event");
            return;
        }

        if (participationType === "") {
            alert("Select participation type");
            return;
        }


        if (participationType === "Team") {

            if (teamName === "") {
                alert("Enter team name");
                return;
            }

            if (teamSize === "") {
                alert("Enter team size");
                return;
            }

            const size = parseInt(teamSize);

            if (size < 2 || size > 4) {
                alert("Team size must be between 2 and 4");
                return;
            }
        }

     
        let registrations =
            JSON.parse(localStorage.getItem("registrations")) || [];

        const duplicate = registrations.find(function (item) {
            return (
                item.regNo === regNo &&
                item.eventName === eventName
            );
        });

        if (duplicate) {
            alert("Duplicate registration not allowed");
            return;
        }

 
        const participant = {
            fname,
            lname,
            regNo,
            email,
            category,
            eventName,
            participationType,
            teamName,
            teamSize
        };

        registrations.push(participant);

        localStorage.setItem(
            "registrations",
            JSON.stringify(registrations)
        );


        messageBox.innerHTML = `
            <h3 style="color:green;">
                Registration Successful!
            </h3>
        `;


        detailsBox.innerHTML = `
            <h3>Participant Details</h3>

            <p><strong>Name:</strong> ${fname} ${lname}</p>

            <p><strong>Registration No:</strong> ${regNo}</p>

            <p><strong>Email:</strong> ${email}</p>

            <p><strong>Category:</strong> ${category}</p>

            <p><strong>Event:</strong> ${eventName}</p>

            <p><strong>Participation Type:</strong> ${participationType}</p>

            ${
                participationType === "Team"
                ? `
                <p><strong>Team Name:</strong> ${teamName}</p>

                <p><strong>Team Size:</strong> ${teamSize}</p>
                `
                : ""
            }
        `;


        updateRegistrationCount();

        form.reset();
    });

    function updateRegistrationCount() {

        let registrations =
            JSON.parse(localStorage.getItem("registrations")) || [];

        // Count registrations by event
        let eventCounts = {};

        registrations.forEach(function (item) {

            if (eventCounts[item.eventName]) {
                eventCounts[item.eventName]++;
            } else {
                eventCounts[item.eventName] = 1;
            }
        });

        let output = "<h3>Total Registrations</h3>";

        if (registrations.length === 0) {
            output += "<p>No registrations yet</p>";
        } else {

            for (let event in eventCounts) {

                output += `
                    <p>
                        <strong>${event}</strong> :
                        ${eventCounts[event]} registrations
                    </p>
                `;
            }
        }

        countBox.innerHTML = output;
    }
});