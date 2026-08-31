// 处理 POST 请求
export async function POST(request) {
    try {
        // 解析请求体（JSON 格式）
        const data = await request.json()

        // 简单校验
        if (!data.title || !data.content) {
            return Response.json(
                { error: '标题和内容不能为空' },
                { status: 400 }, // 400 错误状态码
            )
        }

        // 模拟业务逻辑（如存入数据库）
        const result = {
            success: true,
            data: { ...data, id: Date.now() },
        }

        // 返回成功响应（201 表示创建成功）
        return Response.json(result, { status: 201 })
    } catch (error) {
        // 处理解析错误（如非 JSON 格式请求体）
        return Response.json({ error: '请求格式错误，需为 JSON' }, { status: 400 })
    }
}

// 处理不支持的方法（如 GET）
export async function GET() {
    return Response.json(
        { error: '仅支持 POST 请求' },
        { status: 405 }, // 405 方法不允许
    )
}
