using Dapper;
using DapperPostgreMVC.Data;
using DapperPostgreMVC.Models;

namespace DapperPostgreMVC.Services;

public class EmployeeService : IEmployeeService
{
    private readonly DapperContext _context;

    public EmployeeService(DapperContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Employee>> GetAllAsync()
    {
        var query = "SELECT * FROM \"Employees\"";
        using var connection = _context.CreateConnection();
        return await connection.QueryAsync<Employee>(query);
    }

    public async Task<Employee?> GetByIdAsync(int id)
    {
        var query = "SELECT * FROM \"Employees\" WHERE \"Id\" = @Id";
        using var connection = _context.CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<Employee>(query, new { Id = id });
    }

    public async Task AddAsync(Employee employee)
    {
        var query = "INSERT INTO \"Employees\" (\"Name\", \"Email\", \"Position\") VALUES (@Name, @Email, @Position)";
        using var connection = _context.CreateConnection();
        await connection.ExecuteAsync(query, employee);
    }

    public async Task UpdateAsync(Employee employee)
    {
        var query = "UPDATE \"Employees\" SET \"Name\" = @Name, \"Email\" = @Email, \"Position\" = @Position WHERE \"Id\" = @Id";
        using var connection = _context.CreateConnection();
        await connection.ExecuteAsync(query, employee);
    }

    public async Task DeleteAsync(int id)
    {
        var query = "DELETE FROM \"Employees\" WHERE \"Id\" = @Id";
        using var connection = _context.CreateConnection();
        await connection.ExecuteAsync(query, new { Id = id });
    }
}
