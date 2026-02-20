#!/usr/bin/env python3
"""
Pixel Studio 辅助工具
用于处理颜色库、主题配置等
"""

import json
import sys
from pathlib import Path

def merge_color_libraries(lib1_path, lib2_path, output_path):
    """
    合并两个颜色库文件
    
    Args:
        lib1_path: 第一个颜色库文件路径
        lib2_path: 第二个颜色库文件路径
        output_path: 输出文件路径
    """
    with open(lib1_path, 'r', encoding='utf-8') as f:
        lib1 = json.load(f)
    
    with open(lib2_path, 'r', encoding='utf-8') as f:
        lib2 = json.load(f)
    
    # 合并颜色库
    merged = {
        "version": 1,
        "libraries": {}
    }
    
    # 添加第一个库的所有内容
    if "libraries" in lib1:
        merged["libraries"].update(lib1["libraries"])
    else:
        merged["libraries"].update(lib1)
    
    # 合并第二个库（同名库会合并颜色，新库会添加）
    if "libraries" in lib2:
        lib2_libs = lib2["libraries"]
    else:
        lib2_libs = lib2
    
    for lib_name, colors in lib2_libs.items():
        if lib_name in merged["libraries"]:
            # 合并同名库的颜色
            merged["libraries"][lib_name].update(colors)
        else:
            # 添加新库
            merged["libraries"][lib_name] = colors
    
    # 保存合并结果
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(merged, f, indent=2, ensure_ascii=False)
    
    print(f"颜色库已合并到: {output_path}")

def validate_color_library(lib_path):
    """
    验证颜色库文件格式
    
    Args:
        lib_path: 颜色库文件路径
    """
    try:
        with open(lib_path, 'r', encoding='utf-8') as f:
            lib = json.load(f)
        
        libraries = lib.get("libraries", lib)
        
        if not isinstance(libraries, dict):
            print("❌ 错误: 颜色库格式不正确")
            return False
        
        valid = True
        for lib_name, colors in libraries.items():
            if not isinstance(colors, dict):
                print(f"❌ 错误: 库 '{lib_name}' 格式不正确")
                valid = False
                continue
            
            for color, name in colors.items():
                if not color.startswith('#') or len(color) != 7:
                    print(f"❌ 警告: 颜色 '{color}' 格式不正确")
                if not isinstance(name, str) or not name.replace('_', '').isalnum():
                    print(f"❌ 警告: 名称 '{name}' 格式不正确（仅支持字母和数字）")
        
        if valid:
            print("✅ 颜色库格式正确")
        
        return valid
        
    except json.JSONDecodeError as e:
        print(f"❌ JSON解析错误: {e}")
        return False
    except Exception as e:
        print(f"❌ 错误: {e}")
        return False

def generate_theme_variants(base_theme_path, output_dir):
    """
    生成主题变体
    
    Args:
        base_theme_path: 基础主题文件路径
        output_dir: 输出目录
    """
    with open(base_theme_path, 'r', encoding='utf-8') as f:
        theme = json.load(f)
    
    variants = {
        "blue": {"primary": "#3b82f6", "accent": "#60a5fa"},
        "purple": {"primary": "#8b5cf6", "accent": "#a78bfa"},
        "green": {"primary": "#10b981", "accent": "#34d399"},
        "red": {"primary": "#ef4444", "accent": "#f87171"},
        "orange": {"primary": "#f59e0b", "accent": "#fbbf24"},
    }
    
    output_path = Path(output_dir)
    output_path.mkdir(exist_ok=True)
    
    for variant_name, colors in variants.items():
        variant_theme = json.loads(json.dumps(theme))
        variant_theme["theme"]["colors"]["primary"] = colors["primary"]
        variant_theme["theme"]["colors"]["primaryHover"] = colors["primary"]
        variant_theme["theme"]["colors"]["accent"] = colors["accent"]
        variant_theme["theme"]["colors"]["accentHover"] = colors["accent"]
        
        output_file = output_path / f"theme_{variant_name}.json"
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(variant_theme, f, indent=2, ensure_ascii=False)
        
        print(f"✅ 生成主题变体: {output_file}")

def main():
    """主函数"""
    if len(sys.argv) < 2:
        print("用法:")
        print("  python utils.py merge <lib1> <lib2> <output>  - 合并颜色库")
        print("  python utils.py validate <lib>                - 验证颜色库")
        print("  python utils.py themes <theme> <output_dir>   - 生成主题变体")
        return
    
    command = sys.argv[1]
    
    if command == "merge":
        if len(sys.argv) != 5:
            print("错误: 需要3个参数: lib1 lib2 output")
            return
        merge_color_libraries(sys.argv[2], sys.argv[3], sys.argv[4])
    
    elif command == "validate":
        if len(sys.argv) != 3:
            print("错误: 需要1个参数: lib")
            return
        validate_color_library(sys.argv[2])
    
    elif command == "themes":
        if len(sys.argv) != 4:
            print("错误: 需要2个参数: theme output_dir")
            return
        generate_theme_variants(sys.argv[2], sys.argv[3])
    
    else:
        print(f"未知命令: {command}")

if __name__ == "__main__":
    main()
