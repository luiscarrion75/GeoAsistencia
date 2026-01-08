import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:mobile/screens/history_screen.dart';
import 'package:mobile/screens/profile_screen.dart';
import 'package:mobile/services/location_service.dart';
import 'package:mobile/services/auth_service.dart';
import 'package:geolocator/geolocator.dart'; // For Position type

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  // Dynamic Sede Data
  double _officeLat = 0.0;
  double _officeLng = 0.0;
  double _allowedRadius = 100.0;
  String _sedeName = "Cargando sede...";

  // State variables
  Map<String, dynamic>? _userData;
  String _userName = "Cargando...";
  String _currentDate = "hoy"; // TODO: Format date dynamically
  bool _isInsideZone = false;
  String _currentAddress = "Buscando ubicación...";
  String _currentCoordinates = "---, ---";
  bool _isLoadingLocation = true;
  
  final _authService = AuthService();

  @override
  void initState() {
    super.initState();
    _loadUserData();
    _formatCurrentDate();
  }
  
  void _formatCurrentDate() {
    final now = DateTime.now();
    // Simple format for now, can use intl package later
    final days = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
    final months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
    setState(() {
        _currentDate = "${days[now.weekday - 1]}, ${now.day} de ${months[now.month - 1]} de ${now.year}";
    });
  }

  Future<void> _loadUserData() async {
    final session = await _authService.getUserSession();
    if (session != null) {
        setState(() {
            _userData = session;
            _userName = "${session['nombre']} ${session['apellido']}";
        });
        
        // Fetch Sede Details
        final sede = await _authService.getSede(session['idSede']);
        if (sede != null) {
            setState(() {
                _officeLat = (sede['latitud'] as num).toDouble();
                _officeLng = (sede['longitud'] as num).toDouble();
                _allowedRadius = (sede['radioMetros'] as num).toDouble();
                _sedeName = sede['nombreSede'];
            });
            _checkLocation();
        } else {
             setState(() => _currentAddress = "No se pudo cargar la información de la sede");
        }
    }
  }

  Future<void> _checkLocation() async {
    if (_officeLat == 0.0 && _officeLng == 0.0) return;

    setState(() => _isLoadingLocation = true);

    try {
      final position = await LocationService().getCurrentPosition();
      
      if (position != null) {
        final distance = LocationService().calculateDistance(
          position.latitude,
          position.longitude,
          _officeLat,
          _officeLng,
        );

        final isInside = distance <= _allowedRadius;

        setState(() {
          _isInsideZone = isInside;
          _currentCoordinates = "${position.latitude.toStringAsFixed(4)}, ${position.longitude.toStringAsFixed(4)}";
          _currentAddress = isInside 
              ? "$_sedeName (Distancia: ${distance.toStringAsFixed(1)}m)" 
              : "Fuera de zona (${distance.toStringAsFixed(1)}m)";
          _isLoadingLocation = false;
        });
      } else {
        setState(() {
          _currentAddress = "No se pudo obtener la ubicación";
          _isLoadingLocation = false;
        });
      }
    } catch (e) {
      setState(() {
        _currentAddress = "Error: $e";
        _isLoadingLocation = false;
      });
    }
  }

  bool _isEntryLoading = false;
  bool _isExitLoading = false;

  Future<void> _handleAttendance(bool isEntry) async {
    if (_userData == null) return;
    
    // Prevent marking if outside zone (double check)
    if (!_isInsideZone) {
         ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Debes estar dentro de la zona para marcar.')),
         );
         return;
    }

    setState(() {
      if (isEntry) {
        _isEntryLoading = true;
      } else {
        _isExitLoading = true;
      }
    });

    try {
        final position = await LocationService().getCurrentPosition();
        if (position == null) throw Exception("Ubicación no disponible");

        final success = await _authService.registerAttendance(
            _userData!['idUsuario'],
            isEntry ? 'entrada' : 'salida',
            position.latitude,
            position.longitude
        );

        if (success && mounted) {
            _showSuccessDialog(isEntry);
        } else if (mounted) {
            ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Error al guardar el registro.')),
            );
        }
    } catch (e) {
        if (mounted) {
            ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(content: Text('Error: $e')),
            );
        }
    } finally {
        if (mounted) {
            setState(() {
                _isEntryLoading = false;
                _isExitLoading = false;
            });
        }
    }
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              _buildHeader(),
              const SizedBox(height: 24),
              _buildStatusCard(),
              const SizedBox(height: 24),
              _buildActionButtons(),
              const SizedBox(height: 32),
              _buildRecentRecords(),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              _userName,
              style: GoogleFonts.inter(
                fontSize: 20,
                fontWeight: FontWeight.bold,
                color: const Color(0xFF0F172A), // Slate-900
              ),
            ),
            const SizedBox(height: 4),
            Text(
              _currentDate,
              style: GoogleFonts.inter(
                fontSize: 14,
                color: const Color(0xFF64748B), // Slate-500
              ),
            ),
          ],
        ),
        GestureDetector(
          onTap: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => const ProfileScreen()),
            );
          },
          child: const CircleAvatar(
            radius: 24,
            backgroundColor: Color(0xFFE2E8F0),
            backgroundImage: NetworkImage('https://i.pravatar.cc/150?u=maria'),
          ),
        ),
      ],
    );
  }

  Widget _buildStatusCard() {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 40, horizontal: 20),
      decoration: BoxDecoration(
        color: _isInsideZone ? const Color(0xFFECFDF5) : const Color(0xFFFEF2F2), // Emerald-50 or Red-50
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: _isInsideZone ? const Color(0xFFD1FAE5) : const Color(0xFFFEE2E2),
          width: 1,
        ),
      ),
      child: Column(
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: _isInsideZone ? const Color(0xFF10B981) : const Color(0xFFEF4444), // Emerald-500 or Red-500
              shape: BoxShape.circle,
            ),
            child: Icon(
              _isInsideZone ? Icons.check_rounded : Icons.close_rounded,
              color: Colors.white,
              size: 32,
            ),
          ),
          const SizedBox(height: 24),
          Text(
            _isInsideZone ? 'DENTRO DE LA ZONA' : 'FUERA DE LA ZONA',
            style: GoogleFonts.inter(
              fontSize: 24,
              fontWeight: FontWeight.w700,
              color: _isInsideZone ? const Color(0xFF059669) : const Color(0xFFDC2626), // Emerald-600 or Red-600
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 12),
          Text(
            _currentAddress,
            style: GoogleFonts.inter(
              fontSize: 16,
              color: const Color(0xFF334155), // Slate-700
              fontWeight: FontWeight.w500,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 8),
          Text(
            _currentCoordinates,
            style: GoogleFonts.inter(
              fontSize: 14,
              color: const Color(0xFF94A3B8), // Slate-400
            ),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }



  void _showSuccessDialog(bool isEntry) {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) => Dialog(
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(24),
        ),
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: const Color(0xFFDCFCE7), // Green-100
                  shape: BoxShape.circle,
                ),
                child: const Icon(
                  Icons.check_rounded,
                  color: Color(0xFF16A34A), // Green-600
                  size: 32,
                ),
              ),
              const SizedBox(height: 16),
              Text(
                'Registro guardado\ncorrectamente',
                textAlign: TextAlign.center,
                style: GoogleFonts.inter(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  color: const Color(0xFF0F172A),
                  height: 1.3,
                ),
              ),
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: const Color(0xFFF8FAFC), // Slate-50
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Column(
                  children: [
                    _buildDetailRow('Tipo:', isEntry ? 'Entrada' : 'Salida', isBold: true),
                    const SizedBox(height: 12),
                    _buildDetailRow('Hora:', '12:31 p. m.'), // Mock time for now
                    const SizedBox(height: 12),
                    _buildDetailRow('Ubicación:', '-0.1807, -78.4678'),
                    const SizedBox(height: 12),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          'Estado:',
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            color: const Color(0xFF64748B),
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: const Color(0xFFDCFCE7),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text(
                            'Sincronizado',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFF16A34A),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.of(context).pop();
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF2563EB),
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                    elevation: 0,
                  ),
                  child: Text(
                    'Volver al inicio',
                    style: GoogleFonts.inter(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildDetailRow(String label, String value, {bool isBold = false}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 14,
            color: const Color(0xFF64748B),
          ),
        ),
        Text(
          value,
          style: GoogleFonts.inter(
            fontSize: 14,
            fontWeight: isBold ? FontWeight.bold : FontWeight.w500,
            color: const Color(0xFF0F172A),
          ),
        ),
      ],
    );
  }

  Widget _buildActionButtons() {
    return Row(
      children: [
        Expanded(
          child: _buildActionButton(
            label: 'Marcar Entrada',
            icon: Icons.login_rounded,
            color: const Color(0xFF2563EB), // Blue-600
            isLoading: _isEntryLoading,
            onPressed: _isExitLoading ? null : () => _handleAttendance(true),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: _buildActionButton(
            label: 'Marcar Salida',
            icon: Icons.logout_rounded,
            color: const Color(0xFF334155), // Slate-700
            isLoading: _isExitLoading,
            onPressed: _isEntryLoading ? null : () => _handleAttendance(false),
          ),
        ),
      ],
    );
  }

  Widget _buildActionButton({
    required String label,
    required IconData icon,
    required Color color,
    required VoidCallback? onPressed,
    required bool isLoading,
  }) {
    return ElevatedButton(
      onPressed: isLoading ? null : onPressed,
      style: ElevatedButton.styleFrom(
        backgroundColor: color,
        disabledBackgroundColor: color, // Keep color when loading
        foregroundColor: Colors.white,
        padding: const EdgeInsets.symmetric(vertical: 24),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
        ),
        elevation: 0,
      ),
      child: isLoading
          ? const SizedBox(
              height: 24,
              width: 24,
              child: CircularProgressIndicator(
                color: Colors.white,
                strokeWidth: 2,
              ),
            )
          : Column(
              children: [
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    shape: BoxShape.circle,
                  ),
                  child: Icon(icon, size: 24),
                ),
                const SizedBox(height: 12),
                Text(
                  label,
                  style: GoogleFonts.inter(
                    fontSize: 16,
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ],
            ),
    );
  }

  Widget _buildRecentRecords() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Registros de hoy',
              style: GoogleFonts.inter(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: const Color(0xFF0F172A),
              ),
            ),
            TextButton(
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const HistoryScreen()),
                );
              },
              child: Text(
                'Ver historial',
                style: GoogleFonts.inter(
                  color: const Color(0xFF2563EB),
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withOpacity(0.04),
                blurRadius: 10,
                offset: const Offset(0, 4),
              ),
            ],
          ),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: const Color(0xFFDCFCE7), // Green-100
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(
                  Icons.login_rounded,
                  color: Color(0xFF16A34A), // Green-600
                  size: 24,
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Entrada',
                      style: GoogleFonts.inter(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                        color: const Color(0xFF0F172A),
                      ),
                    ),
                    Text(
                      '08:30 AM',
                      style: GoogleFonts.inter(
                        fontSize: 14,
                        color: const Color(0xFF64748B),
                      ),
                    ),
                  ],
                ),
              ),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: const Color(0xFFDCFCE7),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  'Sincronizado',
                  style: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: const Color(0xFF16A34A),
                  ),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
