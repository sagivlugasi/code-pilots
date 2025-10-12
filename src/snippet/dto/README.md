# DTOs (Data Transfer Objects)

This folder contains the Data Transfer Objects for the Snippet module.

## Structure

- **`create-snippet.dto.ts`**: DTO for creating new snippets with validation
- **`update-snippet.dto.ts`**: DTO for updating snippets (extends PartialType)
- **`index.ts`**: Barrel export for clean imports

## Best Practices

### ✅ What We're Doing Right:

1. **Validation Decorators**: Using `class-validator` for automatic validation
2. **Separation of Concerns**: DTOs are separate from Prisma models
3. **PartialType**: Using `@nestjs/mapped-types` for DRY code
4. **Barrel Exports**: Clean imports with `./dto` instead of individual files

### 📝 Validation Features:

- `@IsNotEmpty()`: Field cannot be empty
- `@IsString()`: Must be a string
- `@IsArray()`: Must be an array
- `@IsOptional()`: Field is optional
- `@IsString({ each: true })`: Each array element must be a string

### 🔒 Security Features (enabled in `main.ts`):

- **whitelist**: Strips properties without decorators
- **forbidNonWhitelisted**: Rejects requests with extra properties
- **transform**: Automatically converts types

## Usage

```typescript
import { CreateSnippetDto, UpdateSnippetDto } from './dto';
```

## Future Improvements

Consider adding:

- Swagger/OpenAPI decorators (`@ApiProperty()`)
- Custom validators for complex business rules
- Sanitization for XSS protection
- Min/Max length validators
