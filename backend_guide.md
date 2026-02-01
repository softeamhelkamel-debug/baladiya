
# Baladiya AI - Technical Integration Guide

## 1. Database Schema (Optimum)
Avoid storing large Base64 blobs. Store paths/URLs instead.

```sql
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    consultancy VARCHAR(255),
    license_number VARCHAR(100),
    avatar_url VARCHAR(500), -- Store the file path or S3 URL
    enabled BOOLEAN DEFAULT TRUE,
    role VARCHAR(50) DEFAULT 'CONSULTANT'
);
```

## 2. Profile Image Processing (Spring Boot)

### The "Optimum" Flow:
1. **Frontend**: Sends `avatar` as a Base64 string in the JSON body.
2. **Backend**: 
   - Decodes Base64 using `java.util.Base64`.
   - Generates a unique filename (UUID).
   - Saves to a storage bucket (S3) or a local static folder.
   - Saves the resulting URL string to the `avatar_url` database column.

### Implementation Snippet:
```java
// Logic to handle Base64 to File conversion
String base64Image = req.avatar().split(",")[1];
byte[] imageBytes = Base64.getDecoder().decode(base64Image);
String filename = UUID.randomUUID().toString() + ".png";
Files.write(Paths.get("uploads/profiles/" + filename), imageBytes);

user.setAvatarUrl("/static/profiles/" + filename);
```

## 3. Serving Static Images
To make the images visible to the React app, you must expose the upload folder in your `WebMvcConfigurer`:

```java
@Configuration
public class MvcConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:uploads/");
    }
}
```

## 4. AI Reasoning (YOLO + Gemini)
The portal uses a two-stage computer vision process.
1. **YOLO Detection**: Python/FastAPI identifies structural elements.
2. **Gemini Audit**: Spring Boot orchestrates the results and uses Gemini 3 Pro for regulatory reasoning against Qatar Construction Specifications.
