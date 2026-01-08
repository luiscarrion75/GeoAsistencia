import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

class AuthService {
  // CONFIGURAR IP AQUI (Para dispositivo fisico, usa la IP de tu PC, ej. 192.168.1.5)
  // Para emulador Android: 10.0.2.2
  // IP LOCAL ACTUAL: 172.18.93.183
  static const String baseUrl = 'http://172.18.93.183:3000';

  Future<Map<String, dynamic>?> login(String email, String password) async {
    try {
      print('Attempting login to: $baseUrl/users/login');
      final response = await http.post(
        Uri.parse('$baseUrl/users/login'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'email': email,
          'password': password,
        }),
      ).timeout(const Duration(seconds: 10));

      if (response.statusCode == 200 || response.statusCode == 201) {
        final data = jsonDecode(response.body);
        await _saveUserSession(data);
        return data;
      } else {
        print('Login failed: ${response.statusCode} - ${response.body}');
        return null;
      }
    } catch (e) {
      print('Error Login: $e');
      return null;
    }
  }

  Future<void> _saveUserSession(Map<String, dynamic> data) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('user_data', jsonEncode(data));
    await prefs.setInt('user_id', data['idUsuario']);
    await prefs.setInt('sede_id', data['idSede']);
  }

  Future<Map<String, dynamic>?> getUserSession() async {
    final prefs = await SharedPreferences.getInstance();
    final String? userData = prefs.getString('user_data');
    if (userData != null) {
      return jsonDecode(userData);
    }
    return null;
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
  }

  // ---- NEW METHODS FOR API FACADE ----

  Future<Map<String, dynamic>?> getSede(int idSede) async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/sedes/$idSede'));
      if (response.statusCode == 200) {
        return jsonDecode(response.body);
      }
      return null;
    } catch (e) {
      print('Error GetSede: $e');
      return null;
    }
  }

  Future<bool> registerAttendance(int idUsuario, String type, double lat, double lng) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/attendance'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'idUsuario': idUsuario,
          'tipo': type, // 'entrada' or 'salida'
          'latitud': lat,
          'longitud': lng,
        }),
      );
      return response.statusCode == 201;
    } catch (e) {
      print('Error Attendance: $e');
      return false;
    }
  }
}
