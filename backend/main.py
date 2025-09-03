from flask import request,jsonify
from config import db,app
from model import Login
from compliance.routes import compliance_bp
from table_extractor.route import table_extractor_bp

@app.route("/users",methods=["GET"])
def get_user():
    users = Login.query.all()
    json_contacts = list(map(lambda x:x.to_json(),users))
    return jsonify({"users":json_contacts})

@app.route("/login",methods=["POST"])
def login():
    username = request.json.get("username") 
    password = request.json.get("password")
    if Login.query.filter_by(username=username,password=password).first():
        return jsonify({"message":"success"}),200
    else:
         return jsonify({"error":"Invalid credentials"}),401


app.config['UPLOAD_FOLDER'] = 'uploads'

@app.route("/signup",methods=["POST"])
def signup():
    name = request.json.get("name")
    username = request.json.get("username") 
    password = request.json.get("password")
    if not name or not username or not password:
        return jsonify({"error":"Fil all the required file"})
    if Login.query.filter_by(username=username).first():
        return jsonify({"error":"Username Already Exist"})
    new_user = Login(name = name,username=username,password=password)
    try:
        db.session.add(new_user)
        db.session.commit()
    except Exception as e:
        return jsonify({"error": str(e)}),500
    
    return jsonify({"message":"created"}),201

app.register_blueprint(compliance_bp, url_prefix="/compliance")
app.register_blueprint(table_extractor_bp, url_prefix='/table')

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
        app.run(debug=True)
 
