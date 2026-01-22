## Docker Commands
```bash
    docker build -t <image_name> --build-arg NODE_ENV=prod .

    # Windows Powershell only
    docker run -d -p <host_port>:<local_port> -e PORT=5000 <image_name> -v ${PWD}:/usr/src/app

    docker exec -it <container_name_or_id > sh
```