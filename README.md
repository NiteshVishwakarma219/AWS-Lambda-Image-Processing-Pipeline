# 🚀 AWS Serverless Image Processing Pipeline Using AWS Lambda

![AWS](https://img.shields.io/badge/AWS-Cloud-orange)
![Lambda](https://img.shields.io/badge/AWS-Lambda-yellow)
![S3](https://img.shields.io/badge/Amazon-S3-blue)
![SNS](https://img.shields.io/badge/Amazon-SNS-green)
![CloudWatch](https://img.shields.io/badge/CloudWatch-Monitoring-red)

## 📌 Project Overview

This project demonstrates a fully serverless, event-driven architecture on AWS. Whenever an image is uploaded to an Amazon S3 bucket, AWS Lambda is automatically triggered to process the event, copy the image to a destination bucket, send an email notification through Amazon SNS, and generate execution logs in Amazon CloudWatch.

The solution eliminates server management, scales automatically, and follows modern cloud-native architecture principles used by organizations worldwide.

---

## 🎯 Business Problem

Organizations often need to automate file handling workflows such as:

* Image uploads
* Document processing
* Media storage
* Notification delivery
* Event tracking

Managing dedicated servers for these tasks increases operational overhead and infrastructure costs.

This project solves the problem using AWS Serverless Services.

---

## 🏗️ Solution Architecture

```text
                User
                  │
                  ▼
      ┌────────────────────┐
      │ Amazon S3 Input    │
      │ Bucket             │
      └─────────┬──────────┘
                │
        Object Created Event
                │
                ▼
      ┌────────────────────┐
      │ AWS Lambda         │
      │ Function           │
      └──────┬───────┬─────┘
             │       │
             │       │
             ▼       ▼
  ┌────────────────┐ ┌──────────────┐
  │ S3 Output      │ │ Amazon SNS   │
  │ Bucket         │ │ Notification │
  └────────────────┘ └──────┬───────┘
                             │
                             ▼
                        User Email

                             │
                             ▼

                     Amazon CloudWatch
                     Monitoring & Logs
```

---

## ☁️ AWS Services Used

| Service           | Purpose                     |
| ----------------- | --------------------------- |
| AWS Lambda        | Serverless event processing |
| Amazon S3         | Image storage               |
| Amazon SNS        | Email notifications         |
| AWS IAM           | Access management           |
| Amazon CloudWatch | Logging and monitoring      |

---

## 🔥 Key Features

✅ Fully Serverless Architecture

✅ Event-Driven Processing

✅ Automatic S3 Trigger

✅ Email Notification System

✅ CloudWatch Monitoring

✅ IAM Security Controls

✅ No Server Management

✅ Scalable Design

---

## 📂 Project Workflow

### Step 1

User uploads an image to the S3 Input Bucket.

### Step 2

Amazon S3 generates an Object Created event.

### Step 3

AWS Lambda receives the event automatically.

### Step 4

Lambda copies the uploaded image to the Output Bucket.

### Step 5

Amazon SNS sends an email notification.

### Step 6

Amazon CloudWatch stores execution logs.

---

## 📸 Project Screenshots

### S3 Input Bucket

<img src="Screenshots/input-bucket.png">

### S3 Output Bucket

<img src="Screenshots/output-bucket.png">

### SNS Topic

<img src="Screenshots/sns-topic.png">

### Lambda Function

<img src="Screenshots/lambda-function.png">

### Lambda Trigger

<img src="Screenshots/lambda-trigger.png">

### Email Notification

<img src="Screenshots/email-notification.png">

### CloudWatch Logs

<img src="Screenshots/cloudwatch-logs.png">

---

## 🛠️ Lambda Function Logic

1. Receive S3 upload event
2. Extract bucket and file information
3. Copy file to destination bucket
4. Send SNS notification
5. Generate CloudWatch logs
6. Return successful response

---

## 🔐 Security Implementation

* IAM Role-based Access Control
* S3 Bucket Permissions
* SNS Topic Access Management
* CloudWatch Logging
* AWS Managed Security Practices

---

## 📊 Monitoring & Logging

Amazon CloudWatch is used to monitor:

* Lambda Invocations
* Execution Duration
* Success Rate
* Error Rate
* Request IDs
* Function Logs

---

## ⚠️ Troubleshooting Scenarios

### Issue 1: Lambda Not Triggering

Cause:

* S3 Trigger Missing

Solution:

* Verify Event Notification Configuration

---

### Issue 2: Access Denied Error

Cause:

* Missing IAM Permissions

Solution:

* Attach Required IAM Policies

---

### Issue 3: Email Not Received

Cause:

* SNS Subscription Not Confirmed

Solution:

* Confirm Subscription Email

---

### Issue 4: File Not Copied

Cause:

* Incorrect Bucket Name

Solution:

* Verify Source and Destination Buckets

---

### Issue 5: Lambda Timeout

Cause:

* Large Files

Solution:

* Increase Lambda Timeout Configuration

---

## 💰 Benefits of Serverless Architecture

* Pay Only For Usage
* Automatic Scaling
* Reduced Operational Cost
* High Availability
* Simplified Infrastructure Management
* Faster Development Cycle

---

## 🎓 Skills Demonstrated

* AWS Lambda
* Amazon S3
* Amazon SNS
* AWS IAM
* Amazon CloudWatch
* Event-Driven Architecture
* Serverless Computing
* Cloud Monitoring
* Cloud Security
* Troubleshooting

---

## 🚀 Future Enhancements

* Image Resizing
* Watermarking
* Virus Scanning
* Metadata Extraction
* API Gateway Integration
* DynamoDB Storage
* CI/CD Deployment Pipeline

---

## 👨‍💻 Author

**Nitesh Vishwakarma**

BCA (Cloud & Security)

Passionate about Cloud Computing, DevOps, AWS, Serverless Architecture, Security, and Automation.

---

⭐ If you found this project useful, please consider giving it a Star.
