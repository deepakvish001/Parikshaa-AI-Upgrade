import java.io.*;
import java.util.*;

public class Main {
    // platform i has balance b[i] (b[0] is unused), bridge j joins u[j] and v[j]. Return the count.
    static int stuckGroups(int n, long[] b, int[] u, int[] v) {
        int m = u.length;
        int[] head = new int[n + 1];
        Arrays.fill(head, -1);
        int[] to = new int[2 * m];
        int[] next = new int[2 * m];
        for (int j = 0, e = 0; j < m; j++) {
            to[e] = v[j];
            next[e] = head[u[j]];
            head[u[j]] = e++;
            to[e] = u[j];
            next[e] = head[v[j]];
            head[v[j]] = e++;
        }
        int[] colour = new int[n + 1];
        int[] todo = new int[n];
        int stuck = 0;
        for (int start = 1; start <= n; start++) {
            if (colour[start] != 0) continue;
            colour[start] = 1;
            int size = 0;
            todo[size++] = start;
            boolean two = true;
            long diff = 0;
            while (size > 0) {
                int x = todo[--size];
                diff += colour[x] * b[x];  // viz: take
                for (int e = head[x]; e >= 0; e = next[e]) {
                    int y = to[e];
                    if (colour[y] == 0) {
                        colour[y] = -colour[x];
                        todo[size++] = y;
                    } else if (colour[y] == colour[x]) {
                        two = false;
                    }
                }
            }
            if (two ? diff != 0 : diff % 2 != 0) stuck++;
        }
        return stuck;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] b = new long[n + 1];
        for (int i = 1; i <= n; i++) b[i] = in.nextLong();
        int[] u = new int[m];
        int[] v = new int[m];
        for (int j = 0; j < m; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
        }
        System.out.println(stuckGroups(n, b, u, v));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
