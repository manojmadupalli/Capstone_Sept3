using Microsoft.AspNetCore.Mvc;
using FractoBackend.Data;
using FractoBackend.Models;

namespace FractoBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DoctorsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public DoctorsController(AppDbContext db)
        {
            _db = db;
        }

        // GET: api/doctors
        [HttpGet]
        public IActionResult GetAll()
        {
            var doctors = _db.Doctors.ToList();
            return Ok(doctors);
        }

        // GET: api/doctors/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var doctor = _db.Doctors.FirstOrDefault(d => d.DoctorId == id);
            if (doctor == null)
                return NotFound();
            return Ok(doctor);
        }

        // POST: api/doctors
        // [HttpPost]
        // public IActionResult Add([FromBody] Doctor doctor)
        // {
        //     if (doctor == null)
        //         return BadRequest();

        //     _db.Doctors.Add(doctor);
        //     _db.SaveChanges();
        //     return CreatedAtAction(nameof(GetById), new { id = doctor.DoctorId }, doctor);
        // }
        [HttpPost]
public async Task<IActionResult> AddDoctor([FromBody] CreateDoctorDto dto)
{
    var doctor = new Doctor
    {
        Name = dto.Name,
        SpecializationId = dto.SpecializationId,
        City = dto.City,
        Rating = dto.Rating,
        ProfileImagePath = dto.ProfileImagePath,
        CreatedAt = DateTime.UtcNow
    };

    _db.Doctors.Add(doctor);
    await _db.SaveChangesAsync();

    return Ok(doctor);
}



        // PUT: api/doctors/{id}
        // [HttpPut("{id}")]
        // public IActionResult Update(int id, [FromBody] Doctor doctor)
        // {
        //     var existing = _db.Doctors.FirstOrDefault(d => d.DoctorId == id);
        //     if (existing == null)
        //         return NotFound();

        //     existing.Name = doctor.Name;
        //     existing.City = doctor.City;
        //     existing.SpecializationId = doctor.SpecializationId;
        //     existing.Rating = doctor.Rating;
        //     existing.ProfileImagePath = doctor.ProfileImagePath;
        //     _db.SaveChanges();
        //     return NoContent();
        // }
        
        [HttpPut("{id}")]
public IActionResult UpdateDoctor(int id, [FromBody] DoctorUpdateDto dto)
{
    var doctor = _db.Doctors.FirstOrDefault(d => d.DoctorId == id);
    if (doctor == null)
        return NotFound();

    // Validate specialization exists
    if (!_db.Specializations.Any(s => s.SpecializationId == dto.SpecializationId))
        return BadRequest("Specialization does not exist.");

    // Update fields
    doctor.Name = dto.Name;
    doctor.SpecializationId = dto.SpecializationId;
    doctor.City = dto.City;
    doctor.Rating = dto.Rating;
    doctor.ProfileImagePath = dto.ProfileImagePath;

    _db.SaveChanges();
    return NoContent();
}


        // DELETE: api/doctors/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var existing = _db.Doctors.FirstOrDefault(d => d.DoctorId == id);
            if (existing == null)
                return NotFound();

            _db.Doctors.Remove(existing);
            _db.SaveChanges();
            return NoContent();
        }
    }
}
