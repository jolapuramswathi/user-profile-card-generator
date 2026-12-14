
const form = document.getElementById("profileForm");
const errorMessage = document.getElementById("errorMessage");
const profileCard = document.getElementById("profileCard");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    errorMessage.textContent = "";
    profileCard.hidden = true;

    const profileData = {
        name: document.getElementById("name").value,
        bio: document.getElementById("bio").value,
        image_url: document.getElementById("image_url").value
    };

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const result = await response.json();

        if (!response.ok) {
            errorMessage.textContent = result.error;
            return;
        }

        // Build card using server response
        document.getElementById("profileName").textContent = result.name;
        document.getElementById("profileBio").textContent = result.bio;

        const image = document.getElementById("profileImage");
        image.src = result.image_url;

        image.onerror = function() {
            image.removeAttribute("src");
            errorMessage.textContent = "Profile created, but the image could not be loaded.";
        };

        profileCard.hidden = false;

    } catch (error) {
        errorMessage.textContent = "Server connection failed. Please try again.";
    }
});
