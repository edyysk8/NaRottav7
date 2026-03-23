import { loginSchema, registerSchema } from './schemas.js';
import { registerUser, validateLogin } from './service.js';
import { redis } from '../../db/index.js';

export async function authRoutes(app: any) {
  app.post('/auth/register', async (request: any) => {
    const body = registerSchema.parse(request.body);
    const user = await registerUser({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      password: body.password,
      role: body.role
    });
    return { user };
  });

  app.post('/auth/login', async (request: any) => {
    const body = loginSchema.parse(request.body);
    const user = await validateLogin(body.email, body.password);

    const accessToken = await app.jwt.sign({
      sub: user.id,
      role: user.role,
      email: user.email
    });

    await redis.set(`session:${user.id}`, accessToken, 'EX', 60 * 60 * 24 * 7);

    return {
      accessToken,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        isActive: user.is_active
      }
    };
  });

  app.get('/auth/me', async (request: any) => {
    await request.jwtVerify();
    return { user: request.user };
  });
}
