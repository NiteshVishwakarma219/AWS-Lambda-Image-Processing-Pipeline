import { S3Client, CopyObjectCommand } from "@aws-sdk/client-s3";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const s3 = new S3Client({});
const sns = new SNSClient({});

export const handler = async (event) => {

    const sourceBucket =
        event.Records[0].s3.bucket.name;

    const fileKey =
        event.Records[0].s3.object.key;

    const destinationBucket =
        "nitesh-image-output-bucket";

    await s3.send(
        new CopyObjectCommand({
            Bucket: destinationBucket,
            CopySource: `${sourceBucket}/${fileKey}`,
            Key: fileKey
        })
    );

    await sns.send(
        new PublishCommand({
            TopicArn:
                "PASTE_YOUR_TOPIC_ARN_HERE",

            Subject:
                "Image Uploaded",

            Message:
                `Image ${fileKey} copied successfully`
        })
    );

    return {
        statusCode: 200,
        body: "Success"
    };
};