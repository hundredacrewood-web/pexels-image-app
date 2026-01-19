from flask import Flask, render_template, request, jsonify
import requests
import os
from dotenv import load_dotenv

# Load the API Key from the .env file
load_dotenv()
API_KEY = os.getenv('PEXELS_API_KEY')

app = Flask(__name__)

# 1. Route to serve the Frontend HTML
@app.route('/')
def index():
    return render_template('index.html')

# 2. API Route to handle the search logic
@app.route('/get-images')
def get_images():
    query = request.args.get('query') # Get the search term from frontend
    
    if not query:
        return jsonify({'error': 'No query provided'}), 400

    # Pexels API Endpoint
    url = f"https://api.pexels.com/v1/search?query={query}&per_page=9"
    
    headers = {
        "Authorization": API_KEY
    }

    try:
        # Ask Pexels for data
        response = requests.get(url, headers=headers)
        data = response.json()
        return jsonify(data) # Send data back to frontend
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)