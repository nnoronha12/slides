#!/usr/bin/env python3
"""
n8n Dynamic Slide Builder - Test Script (Python)

This script demonstrates how to call the n8n workflow
to generate dynamic HTML presentations.

Usage:
    python test-workflow.py
    python test-workflow.py --interactive
    python test-workflow.py --scenario "Corporate Presentation"

Requirements:
    pip install requests
"""

import argparse
import json
import time
import sys
from typing import Dict, List, Optional
from datetime import datetime
from pathlib import Path

try:
    import requests
except ImportError:
    print("❌ Error: 'requests' module not found")
    print("Install it with: pip install requests")
    sys.exit(1)


# Configuration
CONFIG = {
    # Replace with your n8n webhook URL
    'webhook_url': 'http://localhost:5678/webhook/generate-slides',
    
    # Test scenarios
    'scenarios': [
        {
            'name': 'Corporate Presentation',
            'payload': {
                'topic': 'Q4 Business Review',
                'brand_name': 'TechCorp',
                'brand_logo': 'https://via.placeholder.com/150x50/AA73FD/ffffff?text=TechCorp',
                'slide_count': 6,
                'user_email': 'ceo@techcorp.com'
            }
        },
        {
            'name': 'Startup Pitch Deck',
            'payload': {
                'topic': 'Seed Funding Pitch',
                'brand_name': 'StartupXYZ',
                'brand_logo': 'https://via.placeholder.com/150x50/821BF3/ffffff?text=StartupXYZ',
                'slide_count': 10,
                'user_email': 'founder@startupxyz.com'
            }
        },
        {
            'name': 'Product Launch',
            'payload': {
                'topic': 'New AI Product Launch',
                'brand_name': 'InnovateLabs',
                'brand_logo': 'https://via.placeholder.com/150x50/AA73FD/ffffff?text=InnovateLabs',
                'slide_count': 8,
                'user_email': 'product@innovatelabs.com'
            }
        },
        {
            'name': 'Training Workshop',
            'payload': {
                'topic': 'AI Enablement Workshop',
                'brand_name': 'Solutions+',
                'brand_logo': 'https://via.placeholder.com/150x50/821BF3/ffffff?text=Solutions%2B',
                'slide_count': 12,
                'user_email': 'training@solutionsplus.com'
            }
        }
    ]
}


def format_duration(ms: float) -> str:
    """Format duration in human-readable format"""
    if ms < 1000:
        return f"{ms:.0f}ms"
    elif ms < 60000:
        return f"{ms / 1000:.1f}s"
    else:
        minutes = int(ms / 60000)
        seconds = int((ms % 60000) / 1000)
        return f"{minutes}m {seconds}s"


def save_html(filename: str, html: str) -> Path:
    """Save HTML to file"""
    output_dir = Path(__file__).parent / 'generated-presentations'
    output_dir.mkdir(exist_ok=True)
    
    filepath = output_dir / filename
    filepath.write_text(html, encoding='utf-8')
    
    return filepath


def make_request(url: str, data: Dict) -> Dict:
    """Make HTTP POST request to n8n webhook"""
    try:
        response = requests.post(
            url,
            json=data,
            headers={'Content-Type': 'application/json'},
            timeout=300  # 5 minutes timeout
        )
        
        return {
            'status_code': response.status_code,
            'headers': dict(response.headers),
            'body': response.json() if response.headers.get('content-type', '').startswith('application/json') else response.text
        }
    except requests.exceptions.RequestException as e:
        raise Exception(f"Request failed: {str(e)}")


def run_scenario(scenario: Dict, webhook_url: str) -> Dict:
    """Run a single test scenario"""
    print(f"\n{'=' * 60}")
    print(f"🎬 Running: {scenario['name']}")
    print(f"{'=' * 60}")
    
    print('\n📤 Request Payload:')
    print(json.dumps(scenario['payload'], indent=2))
    
    start_time = time.time()
    
    try:
        print('\n⏳ Sending request to n8n workflow...')
        response = make_request(webhook_url, scenario['payload'])
        
        duration_ms = (time.time() - start_time) * 1000
        
        print(f"\n✅ Response received ({response['status_code']}) in {format_duration(duration_ms)}")
        
        if response['status_code'] in [200, 201]:
            print('\n📊 Response Data:')
            print(json.dumps(response['body'], indent=2))
            
            # If response includes HTML, save it
            if isinstance(response['body'], dict) and response['body'].get('data', {}).get('html_preview'):
                filename = f"{scenario['payload']['topic'].replace(' ', '-').lower()}-{int(time.time())}.html"
                
                print(f"\n💾 HTML preview available (first 500 chars shown in response)")
                print(f"   Full HTML would be saved to: generated-presentations/{filename}")
            
            # Display slide metadata
            if isinstance(response['body'], dict) and response['body'].get('data', {}).get('slides'):
                print('\n📑 Generated Slides:')
                for idx, slide in enumerate(response['body']['data']['slides'], 1):
                    print(f"   {idx}. [{slide['type'].upper()}] {slide['title']}")
            
            return {
                'success': True,
                'scenario': scenario['name'],
                'duration': duration_ms,
                'slide_count': response['body'].get('data', {}).get('slide_count', 0) if isinstance(response['body'], dict) else 0
            }
        else:
            print(f"\n❌ Request failed with status {response['status_code']}")
            print('Response:', response['body'])
            
            return {
                'success': False,
                'scenario': scenario['name'],
                'duration': duration_ms,
                'error': f"HTTP {response['status_code']}"
            }
    except Exception as error:
        duration_ms = (time.time() - start_time) * 1000
        
        print(f"\n❌ Error: {str(error)}")
        
        return {
            'success': False,
            'scenario': scenario['name'],
            'duration': duration_ms,
            'error': str(error)
        }


def run_all_tests(webhook_url: str) -> List[Dict]:
    """Run all test scenarios"""
    print('\n🚀 n8n Dynamic Slide Builder - Test Suite')
    print(f'📍 Webhook URL: {webhook_url}')
    print(f'🧪 Test Scenarios: {len(CONFIG["scenarios"])}')
    
    results = []
    
    for idx, scenario in enumerate(CONFIG['scenarios']):
        result = run_scenario(scenario, webhook_url)
        results.append(result)
        
        # Wait between tests to avoid rate limiting
        if idx < len(CONFIG['scenarios']) - 1:
            print('\n⏸️  Waiting 2 seconds before next test...')
            time.sleep(2)
    
    # Summary
    print(f"\n\n{'=' * 60}")
    print('📊 TEST SUMMARY')
    print(f"{'=' * 60}\n")
    
    successful = sum(1 for r in results if r['success'])
    failed = len(results) - successful
    total_duration = sum(r['duration'] for r in results)
    avg_duration = total_duration / len(results)
    
    print(f"✅ Successful: {successful}/{len(results)}")
    print(f"❌ Failed: {failed}/{len(results)}")
    print(f"⏱️  Total Time: {format_duration(total_duration)}")
    print(f"⏱️  Average Time: {format_duration(avg_duration)}")
    
    print('\n📋 Detailed Results:\n')
    for idx, result in enumerate(results, 1):
        icon = '✅' if result['success'] else '❌'
        status = 'SUCCESS' if result['success'] else f"FAILED ({result.get('error', 'Unknown')})"
        slides = f" - {result['slide_count']} slides" if result.get('slide_count') else ''
        
        print(f"{icon} {idx}. {result['scenario']}")
        print(f"   Status: {status}")
        print(f"   Duration: {format_duration(result['duration'])}{slides}")
    
    print('\n' + '=' * 60 + '\n')
    
    return results


def run_interactive(webhook_url: str):
    """Run interactive mode"""
    print('\n🎨 n8n Dynamic Slide Builder - Interactive Mode\n')
    
    try:
        topic = input('📝 Presentation Topic: ').strip()
        brand = input('🏢 Brand Name: ').strip()
        slide_count_str = input('📊 Number of Slides (default: 5): ').strip()
        email = input('📧 Email (optional): ').strip()
        
        payload = {
            'topic': topic or 'Custom Presentation',
            'brand_name': brand or 'Company',
            'slide_count': int(slide_count_str) if slide_count_str else 5,
        }
        
        if email:
            payload['user_email'] = email
        
        scenario = {
            'name': 'Interactive Test',
            'payload': payload
        }
        
        run_scenario(scenario, webhook_url)
    except KeyboardInterrupt:
        print('\n\n❌ Cancelled by user')
        sys.exit(1)
    except Exception as error:
        print(f'\n❌ Error in interactive mode: {str(error)}')
        sys.exit(1)


def main():
    """Main entry point"""
    parser = argparse.ArgumentParser(
        description='n8n Dynamic Slide Builder - Test Script',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  python test-workflow.py
  python test-workflow.py --interactive
  python test-workflow.py --scenario "Corporate Presentation"
  python test-workflow.py --url http://localhost:5678/webhook/generate-slides
        """
    )
    
    parser.add_argument(
        '--interactive', '-i',
        action='store_true',
        help='Run in interactive mode (prompt for input)'
    )
    parser.add_argument(
        '--scenario',
        type=str,
        help='Run a specific scenario by name'
    )
    parser.add_argument(
        '--url',
        type=str,
        default=CONFIG['webhook_url'],
        help='Override webhook URL'
    )
    
    args = parser.parse_args()
    
    webhook_url = args.url
    
    # Run specific scenario
    if args.scenario:
        scenario = next((s for s in CONFIG['scenarios'] if s['name'] == args.scenario), None)
        
        if scenario:
            run_scenario(scenario, webhook_url)
        else:
            print(f'❌ Scenario "{args.scenario}" not found')
            print('\nAvailable scenarios:')
            for s in CONFIG['scenarios']:
                print(f"  - {s['name']}")
            sys.exit(1)
        return
    
    # Interactive mode
    if args.interactive:
        run_interactive(webhook_url)
        return
    
    # Default: run all tests
    results = run_all_tests(webhook_url)
    
    # Exit with appropriate code
    failed = sum(1 for r in results if not r['success'])
    sys.exit(1 if failed > 0 else 0)


if __name__ == '__main__':
    main()




