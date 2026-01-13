import express from 'express';
import * as z from 'zod';
const user = express.Router();
import { prisma } from '../lib/prisma.js';
import { RoleType } from '../../generated/prisma/enums.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
const signupZod = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string(),
    role: z.string()
});
const signUpZodNoRole = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string()
});
user.post("/signup", async (req, res) => {
    try {
        const validation = signupZod.safeParse(req.body);
        if (!validation.success) {
            res.status(400).json({
                success: false,
                data: null,
                error: "INVALID_REQUEST"
            });
            return;
        }
        const { name, email, password, role } = validation.data;
        const checkForDuplicate = await prisma.users.findFirst({
            where: {
                email: email
            }
        });
        if (checkForDuplicate) {
            res.status(400).json({
                success: false,
                data: null,
                error: "EMAIL_ALREADY_EXISTS"
            });
            return;
        }
        //bcrypt the password
        const hashPassword = await bcrypt.hash(password, 10);
        const createUser = await prisma.users.create({
            data: {
                name: name,
                email: email,
                password: hashPassword,
                role: role === "creator" ? RoleType.creator : RoleType.contestee,
            }
        });
        if (createUser) {
            console.log(createUser);
            res.status(201).json({
                success: true,
                data: {
                    id: createUser.id,
                    name: createUser.name,
                    email: createUser.email,
                    role: createUser.role
                },
                error: null
            });
            return;
        }
    }
    catch (e) {
        console.log(`Error at route /signup on user router: ${e}`);
        res.status(401).json({
            success: false,
            data: null,
            error: "INVALID_CREDENTIALS"
        });
        return;
    }
});
const loginZod = z.object({
    email: z.email(),
    password: z.string()
});
user.post("/login", async (req, res) => {
    try {
        const validation = loginZod.safeParse(req.body);
        if (!validation.success) {
            res.status(400).json({
                success: false,
                data: null,
                error: "INVALID_REQUEST"
            });
            return;
        }
        const { email, password } = validation.data;
        const findUser = await prisma.users.findFirst({
            where: {
                email: email,
            }
        });
        if (!findUser) {
            res.status(401).json({
                success: false,
                data: null,
                error: "INVALID_CREDENTIALS"
            });
            return;
        }
        ;
        const match = await bcrypt.compare(password, findUser.password);
        if (match) {
            const token = jwt.sign({ id: findUser.id }, process.env.SECRET_KEY, { expiresIn: "1hr" });
            if (token) {
                res.status(200).json({
                    success: true,
                    data: {
                        token: token
                    },
                    error: null
                });
                return;
            }
        }
        else {
            res.status(401).json({
                success: false,
                data: null,
                error: "INVALID_CREDENTIALS"
            });
            return;
        }
    }
    catch (e) {
        console.log(`Error: ${e}`);
        res.status(401).json({
            success: false,
            data: null,
            error: "INVALID_CREDENTIALS"
        });
    }
});
export default user;
//# sourceMappingURL=user.js.map