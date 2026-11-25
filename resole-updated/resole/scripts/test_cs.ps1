$csharp = @'
public class TestAddType {
    public static string Hello() { return "C# compilation works perfectly!"; }
}
'@

Add-Type -TypeDefinition $csharp
[TestAddType]::Hello()
