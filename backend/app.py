from flask import Flask, request, jsonify 
from flask_cors import CORS 
from models import db, AnalysisRecord
from stats_engine import calculate_statistics

app = Flask(__name__)

# 1. CORS Enable Karna (Taake Stage 2 mein React backend se baat kar sake)
CORS(app, resources={r"/api/*": {"origins": "*"}})


# 2. SQLite Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///insightpluse.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# 3. API Endpoint 1: Numbers Analyze Karna aur Save Karna
@app.route('/api/analyze', methods = ['POST'])
def analyze_data():
    # Frontend se aane wala JSON data pakarna
    data = request.get_json()
    
    if not data or 'numbers' not in data:
        return jsonify({"error": "Numbers list is required"}), 400
    
    dataset_name = data.get('dataset_name', 'Untitled Dataset')
    numbers = data['numbers']
    
    try:
        # Frontend se aane wala JSON data pakarna
        results = calculate_statistics(numbers)
         # Database mein record save karna
        new_record = AnalysisRecord(
             dataset_name = dataset_name,
             count = results['count'],
             mean = results['mean'],
             median = results['median'],
             mode = results['mode'],
             variance = results['variance'],
             std = results['std'],
             iqr = results['iqr']
        )
        db.session.add(new_record)
        db.session.commit()
         
          # Result + Saved ID wapas JSON mein bhejna (201 = Created)
        return jsonify({
            "message": "Analysis completed and saved in databased",
            "id": new_record.id,
            "dataset_name": dataset_name,
            "stats": results
        }), 201
    
    except ValueError as e:
        # Agar kam az kam 2 numbers na hon to stats_engine ka error pakarna
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Servier Issue"}), 500
    
# 4 API Endpoint 2: Saari Purani History Dekhna
@app.route('/api/history', methods=['GET'])
def get_history():
    # Naye records sabse upar dikhane ke liye desc() (descending order) lagaya
    records = AnalysisRecord.query.order_by(AnalysisRecord.created_at.desc()).all()
    
    # Har record ko to_dict() se dictionary bana kar list mein dalna
    history_list = [record.to_dict() for record in records]
    return jsonify(history_list), 200

# 5. API Endpoint 3: Kisi Record Ko Delete Karna (Dynamic Routing)
@app.route('/api/history/<int:record_id>', methods=['DELETE'])
def delete_record(record_id):
    record = AnalysisRecord.query.get_or_400(record_id)
    db.session.delete(record)
    db.session.commit()
    return jsonify({"message": f"Record ID {record_id} is deleted"})

# 6. Database Tables Create Karna aur Server Start Karna
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, port=5001)