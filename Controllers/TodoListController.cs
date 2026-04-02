using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ToDoList.Data;
using ToDoList.DTOs;
using ToDoList.Models;
using TaskStatus = ToDoList.Models.TaskStatus;

namespace ToDoList.Controllers
{
    [ApiController]
    [Route("todolist/api/v1/user")]
    public class TodoListController : ControllerBase
    {
        private readonly TodoDBContext _db;
        public TodoListController(TodoDBContext db) => _db = db;

        [HttpPost("add-list")]
        public async Task<IActionResult> AddList([FromBody] CreateTodoDTO dto)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            if (dto.EndDate <= dto.StartDate)
                return BadRequest("EndDate must be greater than StartDate");
            var item = new TodoItem
            {
                TaskName = dto.TaskName.Trim(),
                Description = dto.Description.Trim(),
                StartDate = dto.StartDate.Date,
                EndDate = dto.EndDate.Date,
                TotalEffort = dto.TotalEffort,
                Status = dto.Status
            };
            _db.TodoItems.Add(item);
            try { await _db.SaveChangesAsync(); }
            catch (DbUpdateException) { return Conflict("TaskName must be unique."); }
            return CreatedAtAction(nameof(GetByTaskName), new { taskName = item.TaskName }, item);
        }
        [HttpGet("list/all")]
        public async Task<IActionResult> GetAll()
        {
            var items = await _db.TodoItems
                .OrderByDescending(t => t.TotalEffort)
                .ToListAsync();
            return Ok(items);
        }
        [HttpGet("list/{taskName}")]
        public async Task<IActionResult> GetByTaskName([FromRoute] string taskName)
        {
            if (string.IsNullOrWhiteSpace(taskName)) return BadRequest("TaskName Required");
            var item = await _db.TodoItems.FirstOrDefaultAsync( t => t.TaskName == taskName);
            return item is null ? NotFound()  : Ok(item);

        }
        [HttpPut("update/{taskStatus}")]
        public async Task<IActionResult> UpdateStatus([FromRoute] TaskStatus taskStatus, [FromBody] UpdateStatusDto body)
        {
            if (!ModelState.IsValid) return ValidationProblem(ModelState);
            var item = await _db.TodoItems.FirstOrDefaultAsync(t => t.TaskName == body.TaskName);
            if (item is null) return NotFound($"Task {body.TaskName} not found");
            var today = DateTime.UtcNow.Date;
            var requiredStatus = item.EndDate.Date < today ? TaskStatus.PENDING : TaskStatus.COMPLETED;
            if (body.TaskStatus != requiredStatus) return BadRequest($"Invalid status per rule. Required status is {requiredStatus}");
            item.Status = requiredStatus;
            await _db.SaveChangesAsync();
            return Ok(item);
        }
  
    }
}
