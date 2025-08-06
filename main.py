import psutil
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app,origins=["http://127.0.0.1:5500"])  

def bytes_to_gb(bytes):
    return bytes / (1024 ** 3)

@app.route('/system-stats', methods=['GET'])
def daneKomputera():
    dane = {
        "CPU": psutil.cpu_percent(interval=1),
        "PAMIĘĆ": {
            "Całkowita": bytes_to_gb(psutil.virtual_memory().total),
            "Zużyta": bytes_to_gb(psutil.virtual_memory().used),
            "Wolna": bytes_to_gb(psutil.virtual_memory().available),
            "Procent": psutil.virtual_memory().percent  
        },
        "DYSK C": {
            "Całkowita": bytes_to_gb(psutil.disk_usage('C:').total),
            "Zużyta": bytes_to_gb(psutil.disk_usage('C:').used),
            "Wolna": bytes_to_gb(psutil.disk_usage('C:').free),
            "Procent": psutil.disk_usage('C:').percent
        },
        "DYSK D": {
            "Całkowita": bytes_to_gb(psutil.disk_usage('D:').total),
            "Zużyta": bytes_to_gb(psutil.disk_usage('D:').used),
            "Wolna": bytes_to_gb(psutil.disk_usage('D:').free),
            "Procent": psutil.disk_usage('D:').percent
        }
    }
    return jsonify(dane)

if __name__ == '__main__':
    app.run(debug=True, port=5001)
