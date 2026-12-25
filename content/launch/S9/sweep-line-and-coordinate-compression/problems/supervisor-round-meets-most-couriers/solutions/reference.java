import java.io.*;
import java.util.*;

public class Main {
    // couriers[i] = {l, r}. Return {couriers met, starting minute}.
    static int[] bestRound(int[][] couriers, int d) {
        int n = couriers.length;
        int[] from = new int[n];
        int[] to = new int[n];
        for (int i = 0; i < n; i++) {
            from[i] = Math.max(0, couriers[i][0] - d + 1);
            to[i] = couriers[i][1];
        }
        Arrays.sort(from);
        Arrays.sort(to);
        int best = 0, start = 0, inside = 0;
        for (int i = 0, j = 0; i < n; ) {
            boolean enter = from[i] < to[j];
            int minute = enter ? from[i++] : to[j++];
            inside += enter ? 1 : -1;  // viz: move
            if (inside > best) {
                best = inside;
                start = minute;
            }
        }
        return new int[] {best, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        int[][] couriers = new int[n][2];
        for (int i = 0; i < n; i++) {
            couriers[i][0] = in.nextInt();
            couriers[i][1] = in.nextInt();
        }
        int[] answer = bestRound(couriers, d);
        System.out.println(answer[0] + " " + answer[1]);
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
