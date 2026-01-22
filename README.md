## Docker Commands
```bash
    docker build -t <image_name> --build-arg NODE_ENV=prod .

    # Windows Powershell only
    docker run -d -p <host_port>:<local_port> -e PORT=5000 <image_name> -v ${PWD}:/usr/src/app

    docker exec -it <container_name_or_id > sh
```

## Docker Debug Commands
```bash
docker volume ls
docker volume inspect devops-analysis_mongo-data
docker exec -it <mongo_database_container_name/id > mongosh

use users-poc
show collections
db.users.find()
```