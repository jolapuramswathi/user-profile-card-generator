
from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/profile", methods=["POST"])
def create_profile():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON data"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("image_url", "").strip()

    # Required field validation
    if not name or not bio or not image_url:
        return jsonify({
            "error": "All fields are required!"
        }), 400

    # Bio length validation
    if len(bio) > 300:
        return jsonify({
            "error": "Bio must not exceed 300 characters!"
        }), 400

    # Image URL validation
    parsed_url = urlparse(image_url)

    if not image_url.startswith("https://") or not parsed_url.netloc:
        return jsonify({
            "error": "Image URL must start with https://"
        }), 400

    # Return profile as JSON
    return jsonify({
        "name": name,
        "bio": bio,
        "image_url": image_url
    }), 200


if __name__ == "__main__":
    app.run(debug=True)
